<template>
  <el-dialog
    :title="title"
    :visible.sync="visible"
    :width="width"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
  >
    <div class="print-dialog-content">
      <!-- 顶部操作栏 -->
      <div class="top-bar">
        <el-checkbox v-model="selectAll" @change="handleSelectAll">全选按钮</el-checkbox>
        <div class="copy-count">
          <span>份数</span>
          <el-input-number
            v-model="localCopyNum"
            :min="1"
            :max="99"
            :step="1"
            size="small"
          />
        </div>
      </div>
      
      <!-- 条形码区域 -->
      <div class="barcode-section">
      
        
        <div class="barcode-container">
          <!-- 切换按钮 -->
          <el-button
            type="text"
            class="nav-btn"
            @click="prevBarcode"
            :disabled="currentIndex <= 0"
          >
            <i class="el-icon-arrow-left"></i>
          </el-button>
          
          <!-- 条形码列表 -->
          <div class="barcode-list">
            <div 
              v-for="(barcode, index) in barcodesWithSelection" 
              :key="barcode.code"
              class="barcode-item"
              :class="{ 'selected': barcode.selected }"
              v-show="index === currentIndex"
            >
            <el-checkbox 
              :value="barcode.selected" 
              @change="(val) => toggleBarcodeSelection(barcode, val)"
            ></el-checkbox>
              <div class="barcode">
                <img :src="generateBarcodeUrl(barcode.code)" alt="条形码" />
              </div>
              <div class="barcode-info">
                <div class="code">{{ barcode.code }}</div>
                <div class="material">{{ barcode.material }}</div>
                <div class="date">{{ barcode.date }}</div>
              </div>
              <div class="copy-info">份数: {{ index + 1 }}/{{ barcodes.length }}</div>
            </div>
          </div>
          
          <el-button
            type="text"
            class="nav-btn"
            @click="nextBarcode"
            :disabled="currentIndex >= barcodes.length - 1"
          >
            <i class="el-icon-arrow-right"></i>
          </el-button>
        </div>
      </div>
      
      <!-- 底部按钮 -->
      <div class="bottom-buttons">
        <el-button @click="handleCancel">取消</el-button>
        <el-button type="primary" @click="handlePrint">
          打印
        </el-button>
      </div>
    </div>
  </el-dialog>
</template>

<script>
import JsBarcode from 'jsbarcode'
import printJS from 'print-js'

export default {
  name: 'PrintDialog',
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    title: {
      type: String,
      default: '补打印一次加密标签'
    },
    width: {
      type: String,
      default: '500px'
    },
    barcodes: {
      type: Array,
      default: () => []
    },
    copyNum: {
      type: Number,
      default: 1
    }
  },
  data() {
    return {
      selectAll: false,
      currentIndex: 0,
      selectedBarcodes: [],
      localCopyNum: 1
    }
  },
  computed: {
    barcodesWithSelection() {
      return this.barcodes.map(barcode => ({
        ...barcode,
        selected: this.selectedBarcodes.some(b => b.code === barcode.code)
      }))
    }
  },
  watch: {
    visible: {
      handler(newVal) {
        if (newVal) {
          this.initData()
        }
      },
      immediate: true
    },
    copyNum: {
      handler(newVal) {
        this.localCopyNum = newVal
      },
      immediate: true
    }
  },
  methods: {
    initData() {
      this.currentIndex = 0
      this.localCopyNum = this.copyNum
      this.selectAll = true
      this.selectedBarcodes = [...this.barcodes]
    },
    handleSelectAll(val) {
      this.selectAll = val
      if (val) {
        this.selectedBarcodes = [...this.barcodes]
      } else {
        this.selectedBarcodes = []
      }
    },
    toggleBarcodeSelection(barcode, value) {
      const index = this.selectedBarcodes.findIndex(b => b.code === barcode.code)
      const shouldSelect = value === undefined ? index === -1 : value
      
      if (shouldSelect && index === -1) {
        this.selectedBarcodes.push(barcode)
      } else if (!shouldSelect && index !== -1) {
        this.selectedBarcodes.splice(index, 1)
      }
      this.updateSelectAllState()
    },
    updateSelectAllState() {
      this.selectAll = this.selectedBarcodes.length === this.barcodes.length && this.barcodes.length > 0
    },
    prevBarcode() {
      if (this.currentIndex > 0) {
        this.currentIndex--
      }
    },
    nextBarcode() {
      if (this.currentIndex < this.barcodes.length - 1) {
        this.currentIndex++
      }
    },
    handleCancel() {
      this.$emit('update:visible', false)
      this.$emit('cancel')
    },
    handlePrint() {
      const selectedBarcodes = this.barcodesWithSelection.filter(b => b.selected)
      const barcodesToPrint = selectedBarcodes.length > 0 ? selectedBarcodes : this.barcodes
      
      console.log('打印前选中状态:', {
        selectedBarcodes: this.selectedBarcodes,
        barcodesWithSelection: this.barcodesWithSelection,
        filteredBarcodes: selectedBarcodes,
        finalBarcodes: barcodesToPrint,
        selectAll: this.selectAll
      })
      
      this.printBarcodes(barcodesToPrint, this.localCopyNum)
    },
    printBarcodes(barcodes, copyNum) {
      try {
        console.log('打印数据:', { barcodes, copyNum })
        
        const printContent = barcodes.flatMap(barcode => 
          Array.from({ length: copyNum }, () => `
            <div class="print-item">
              <div class="print-barcode">
                <img src="${this.generateBarcodeUrl(barcode.code)}" alt="条形码" />
              </div>
              <div class="print-info">
                <div class="print-code">${barcode.code}</div>
                <div class="print-material">${barcode.material}</div>
                <div class="print-date">${barcode.date}</div>
              </div>
            </div>
          `)
        ).join('')
        
        const printStyles = `
          <style>
            @media print {
              @page { margin: 10mm; size: A4 }
              body { margin: 0 auto; padding: 0; display: flex; flex-direction: column; align-items: center; -webkit-print-color-adjust: exact; print-color-adjust: exact; background: #fff }
              .print-item { page-break-inside: avoid; text-align: center; padding: 20px; border: 1px solid #000; margin: 10px 0; width: fit-content; max-width: 210mm; box-sizing: border-box; min-height: 50mm; position: relative; overflow: hidden; background: #fff }
              .print-item:last-child { page-break-after: auto }
              .print-barcode { margin-bottom: 15px; width: 100%; display: flex; justify-content: center; align-items: center; background: #fff }
              .print-barcode img { max-width: 150mm; height: 80px !important; min-height: 20mm; object-fit: contain; display: block; image-rendering: -webkit-optimize-contrast, crisp-edges; border: 1px solid #f0f0f; padding: 5px; background: #fff }
              .print-info { margin-top: 15px; font-size: 12px; line-height: 1.8; text-align: center; color: #000 }
              .print-code { font-weight: bold; font-size: 14px; margin-bottom: 8px; font-family: Arial, sans-serif; letter-spacing: 0.5px }
              .print-material { margin-bottom: 6px; font-size: 12px; font-family: Arial, sans-serif }
              .print-date { color: #333; font-size: 11px; font-family: Arial, sans-serif }
            }
          </style>
        `
        
        const styleElement = document.createElement('style')
        styleElement.innerHTML = printStyles
        document.head.appendChild(styleElement)
        
        const uniqueId = 'print-content-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9)
        const printContainer = document.createElement('div')
        printContainer.id = uniqueId
        printContainer.innerHTML = printContent
        printContainer.style.cssText = 'position: absolute; left: -9999px; top: -9999px; visibility: hidden'
        document.body.appendChild(printContainer)
        
        setTimeout(() => {
          if (!document.getElementById(uniqueId)) {
            console.error('打印元素不存在:', uniqueId)
            this.cleanupPrintResources(printContainer, styleElement)
            return
          }
          
          console.log('准备打印，元素ID:', uniqueId)
          
          try {
            printJS({
              printable: uniqueId,
              type: 'html',
              header: '<div style="text-align: center; margin-bottom: 20px; font-size: 14px; color: #666; font-weight: bold; border-bottom: 2px solid #ddd; padding-bottom: 10px;">加密标签打印</div>',
              footer: `<div style="text-align: center; margin-top: 20px; font-size: 11px; color: #999; border-top: 1px solid #eee; padding-top: 10px;">打印时间: ${new Date().toLocaleString()}</div>`,
              style: 'print-custom-style',
              showModal: true,
              modalMessage: '正在准备打印...',
              targetStyles: ['print', 'screen'],
              honorColor: false,
              honorMargins: true,
              frameWidth: 0,
              frameHeight: 0
            })
          } catch (printError) {
            console.error('printJS调用错误:', printError)
          }
          this.$emit('print-confirm', {barcodes, copyNum})
          this.cleanupPrintResources(printContainer, styleElement)
        }, 300)
        
      } catch (error) {
        console.error('打印异常:', error)
      }
    },
    
    cleanupPrintResources(printContainer, styleElement) {
      try {
        if (printContainer && document.body.contains(printContainer)) {
          document.body.removeChild(printContainer)
        }
        if (styleElement && document.head.contains(styleElement)) {
          document.head.removeChild(styleElement)
        }
      } catch (cleanupError) {
        console.error('清理资源时出错:', cleanupError)
      }
    },
    generateBarcodeUrl(code) {
      const canvas = document.createElement('canvas')
      JsBarcode(canvas, code, {
        format: 'CODE128',
        width: 2,
        height: 80,
        displayValue: false,
        margin: 10,
        fontSize: 14,
        font: 'monospace'
      })
      return canvas.toDataURL('image/png', 1.0)
    }
  }
}
</script>

<style scoped>
.print-dialog-content {
  padding: 20px 0;
}

.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding: 0 20px;
}

.copy-count {
  display: flex;
  align-items: center;
  gap: 10px;
}

.barcode-section {
  display: flex;
  align-items: center;
  padding: 0 20px;
  margin-bottom: 30px;
}

.barcode-container {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border: 1px dashed #ccc;
  padding: 20px;
  position: relative;
}

.nav-btn {
  font-size: 24px;
  color: #42b983;
}

.barcode {
  margin-bottom: 15px;
}

.barcode img {
  max-width: 100%;
  height: auto;
}

.barcode-info {
  margin-bottom: 15px;
  font-size: 14px;
  line-height: 1.5;
}

.code {
  font-weight: bold;
  margin-bottom: 5px;
}

.copy-info {
  font-size: 12px;
  color: #666;
}

.barcode-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.barcode-item {
  padding: 20px;
  border: 1px dashed #ccc;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s;
}

.barcode-item:hover {
  background-color: #f5f5f5;
}

.barcode-item.selected {
  background-color: #e6f7ff;
  border-color: #409eff;
}

.bottom-buttons {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding: 0 20px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .top-bar {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  
  .barcode-container {
    flex-direction: column;
    gap: 15px;
  }
  
  .nav-btn {
    margin: 0 10px;
  }
  
  .bottom-buttons {
    justify-content: center;
  }
}
</style>