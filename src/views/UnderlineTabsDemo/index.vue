<template>
  <div class="underline-tabs-demo">
    <div class="demo-shell">
      <div class="demo-header">
        <div class="demo-title">Underline Tabs Demo</div>
        <div class="demo-desc">Compare size, direction, indicator position, disabled state, slots, and key mapping.</div>
      </div>

      <div class="usage-note">
        <div class="usage-title">Usage Notes</div>
        <div class="usage-text">
          Use <code>direction</code> to switch between horizontal and vertical layouts, <code>size</code> to control density,
          <code>disabled</code> for the whole group, and <code>item-key / value-key / label-key</code> for non-standard data.
          Slots available: <code>prefix</code>, <code>label</code>, <code>suffix</code>, <code>extra</code>.
        </div>
      </div>

      <section class="demo-section">
        <div class="section-title">Horizontal</div>
        <div class="demo-grid">
          <div class="demo-card">
            <div class="card-title">size = compact</div>
            <ImcUnderlineTabs v-model="horizontalCompact" :options="tabs" direction="horizontal" size="compact" />
            <div class="card-meta">direction: horizontal, size: compact</div>
            <div class="card-state">active: {{ horizontalCompact }}</div>
          </div>
          <div class="demo-card">
            <div class="card-title">size = default</div>
            <ImcUnderlineTabs v-model="horizontalDefault" :options="tabs" direction="horizontal" size="default" />
            <div class="card-meta">direction: horizontal, size: default</div>
            <div class="card-state">active: {{ horizontalDefault }}</div>
          </div>
          <div class="demo-card">
            <div class="card-title">size = large</div>
            <ImcUnderlineTabs v-model="horizontalLarge" :options="tabs" direction="horizontal" size="large" />
            <div class="card-meta">direction: horizontal, size: large</div>
            <div class="card-state">active: {{ horizontalLarge }}</div>
          </div>
        </div>
      </section>

      <section class="demo-section">
        <div class="section-title">Vertical - indicatorPosition = left</div>
        <div class="demo-grid vertical-grid">
          <div class="demo-card vertical-card">
            <div class="card-title">size = compact</div>
            <ImcUnderlineTabs
              v-model="verticalLeftCompact"
              :options="tabs"
              direction="vertical"
              indicator-position="left"
              size="compact"
            />
            <div class="card-meta">direction: vertical, indicator: left, size: compact</div>
            <div class="card-state">active: {{ verticalLeftCompact }}</div>
          </div>
          <div class="demo-card vertical-card">
            <div class="card-title">size = default</div>
            <ImcUnderlineTabs
              v-model="verticalLeftDefault"
              :options="tabs"
              direction="vertical"
              indicator-position="left"
              size="default"
            />
            <div class="card-meta">direction: vertical, indicator: left, size: default</div>
            <div class="card-state">active: {{ verticalLeftDefault }}</div>
          </div>
          <div class="demo-card vertical-card">
            <div class="card-title">size = large</div>
            <ImcUnderlineTabs
              v-model="verticalLeftLarge"
              :options="tabs"
              direction="vertical"
              indicator-position="left"
              size="large"
            />
            <div class="card-meta">direction: vertical, indicator: left, size: large</div>
            <div class="card-state">active: {{ verticalLeftLarge }}</div>
          </div>
        </div>
      </section>

      <section class="demo-section">
        <div class="section-title">Vertical - indicatorPosition = bottom</div>
        <div class="demo-grid vertical-grid">
          <div class="demo-card vertical-card">
            <div class="card-title">size = compact</div>
            <ImcUnderlineTabs
              v-model="verticalBottomCompact"
              :options="tabs"
              direction="vertical"
              indicator-position="bottom"
              size="compact"
            />
            <div class="card-meta">direction: vertical, indicator: bottom, size: compact</div>
            <div class="card-state">active: {{ verticalBottomCompact }}</div>
          </div>
          <div class="demo-card vertical-card">
            <div class="card-title">size = default</div>
            <ImcUnderlineTabs
              v-model="verticalBottomDefault"
              :options="tabs"
              direction="vertical"
              indicator-position="bottom"
              size="default"
            />
            <div class="card-meta">direction: vertical, indicator: bottom, size: default</div>
            <div class="card-state">active: {{ verticalBottomDefault }}</div>
          </div>
          <div class="demo-card vertical-card">
            <div class="card-title">size = large</div>
            <ImcUnderlineTabs
              v-model="verticalBottomLarge"
              :options="tabs"
              direction="vertical"
              indicator-position="bottom"
              size="large"
            />
            <div class="card-meta">direction: vertical, indicator: bottom, size: large</div>
            <div class="card-state">active: {{ verticalBottomLarge }}</div>
          </div>
        </div>
      </section>

      <section class="demo-section">
        <div class="section-title">Disabled & Slots</div>
        <div class="demo-grid">
          <div class="demo-card">
            <div class="card-title">disabled option</div>
            <ImcUnderlineTabs v-model="disabledValue" :options="disabledTabs" direction="horizontal" size="default" />
            <div class="card-meta">single option disabled</div>
            <div class="card-state">active: {{ disabledValue }}</div>
          </div>
          <div class="demo-card">
            <div class="card-title">prefix / suffix / extra</div>
            <ImcUnderlineTabs v-model="slotValue" :options="slotTabs" direction="horizontal" size="default">
              <template #prefix="{ item }">
                <span v-if="item.badge" class="demo-badge">{{ item.badge }}</span>
              </template>
              <template #suffix="{ item }">
                <span v-if="item.icon" class="demo-icon">{{ item.icon }}</span>
              </template>
              <template #extra="{ item }">
                <span v-if="item.extraText" class="demo-extra">{{ item.extraText }}</span>
              </template>
            </ImcUnderlineTabs>
            <div class="card-meta">slots: prefix / suffix / extra</div>
            <div class="card-state">active: {{ slotValue }}</div>
          </div>
          <div class="demo-card">
            <div class="card-title">group disabled</div>
            <ImcUnderlineTabs v-model="groupDisabledValue" :options="tabs" direction="horizontal" size="default" disabled />
            <div class="card-meta">group disabled = true</div>
            <div class="card-state">active: {{ groupDisabledValue }}</div>
          </div>
        </div>
      </section>

      <section class="demo-section">
        <div class="section-title">Key Mapping</div>
        <div class="demo-grid">
          <div class="demo-card">
            <div class="card-title">mapped keys</div>
            <ImcUnderlineTabs
              v-model="mappedValue"
              :options="mappedTabs"
              item-key="id"
              value-key="code"
              label-key="name"
              direction="horizontal"
              size="default"
            >
              <template #extra="{ item }">
                <span v-if="item.remark" class="demo-extra">{{ item.remark }}</span>
              </template>
            </ImcUnderlineTabs>
            <div class="card-meta">itemKey: id, valueKey: code, labelKey: name</div>
            <div class="card-state">active code: {{ mappedValue }}</div>
          </div>
          <div class="demo-card">
            <div class="card-title">mapped keys - vertical</div>
            <ImcUnderlineTabs
              v-model="mappedVerticalValue"
              :options="mappedTabs"
              item-key="id"
              value-key="code"
              label-key="name"
              direction="vertical"
              indicator-position="bottom"
              size="default"
            />
            <div class="card-meta">vertical + bottom, mapped keys</div>
            <div class="card-state">active code: {{ mappedVerticalValue }}</div>
          </div>
          <div class="demo-card">
            <div class="card-title">current selection preview</div>
            <div class="preview-block">
              <div>horizontal: {{ horizontalDefault }}</div>
              <div>left: {{ verticalLeftDefault }}</div>
              <div>bottom: {{ verticalBottomDefault }}</div>
              <div>mapped: {{ mappedValue }}</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
import ImcUnderlineTabs from "@/components/imc/UnderlineTabs.vue";

export default {
  name: "UnderlineTabsDemo",
  components: {
    ImcUnderlineTabs,
  },
  data() {
    return {
      tabs: [
        { label: "Hot Roll", value: "HOT_ROLLING" },
        { label: "Cold Roll", value: "COLD_ROLLING" },
        { label: "Zinc", value: "ZINC" },
      ],
      disabledTabs: [
        { label: "Hot Roll", value: "HOT_ROLLING" },
        { label: "Cold Roll", value: "COLD_ROLLING", disabled: true },
        { label: "Zinc", value: "ZINC" },
      ],
      slotTabs: [
        { label: "Hot Roll", value: "HOT_ROLLING", badge: "•", icon: "12", extraText: "demo" },
        { label: "Cold Roll", value: "COLD_ROLLING", icon: "8" },
        { label: "Zinc", value: "ZINC", extraText: "new" },
      ],
      mappedTabs: [
        { id: 1, code: "HOT_ROLLING", name: "Hot Roll", remark: "A" },
        { id: 2, code: "COLD_ROLLING", name: "Cold Roll", remark: "B" },
        { id: 3, code: "ZINC", name: "Zinc", remark: "C" },
      ],
      horizontalCompact: "HOT_ROLLING",
      horizontalDefault: "COLD_ROLLING",
      horizontalLarge: "ZINC",
      verticalLeftCompact: "HOT_ROLLING",
      verticalLeftDefault: "COLD_ROLLING",
      verticalLeftLarge: "ZINC",
      verticalBottomCompact: "HOT_ROLLING",
      verticalBottomDefault: "COLD_ROLLING",
      verticalBottomLarge: "ZINC",
      disabledValue: "HOT_ROLLING",
      slotValue: "COLD_ROLLING",
      groupDisabledValue: "ZINC",
      mappedValue: "COLD_ROLLING",
      mappedVerticalValue: "ZINC",
    };
  },
};
</script>

<style lang="scss" scoped>
.underline-tabs-demo {
  padding: 20px;
}

.demo-shell {
  padding: 20px;
  border: 1px solid #ebeef5;
  border-radius: 12px;
  background: #fff;
}

.demo-header {
  margin-bottom: 20px;
}

.demo-title {
  font-size: 20px;
  font-weight: 600;
  color: #303133;
}

.demo-desc {
  margin-top: 8px;
  color: #909399;
  font-size: 13px;
}

.usage-note {
  margin-bottom: 24px;
  padding: 14px 16px;
  border: 1px solid #e4e7ed;
  border-radius: 10px;
  background: #fafcff;
}

.usage-title {
  margin-bottom: 6px;
  font-size: 13px;
  font-weight: 600;
  color: #303133;
}

.usage-text {
  color: #606266;
  font-size: 13px;
  line-height: 1.6;
}

.usage-text code {
  padding: 1px 4px;
  border-radius: 4px;
  background: #eef5ff;
  color: #409eff;
}

.demo-section {
  margin-bottom: 28px;
}

.section-title {
  margin-bottom: 12px;
  font-size: 16px;
  font-weight: 600;
  color: #303133;
}

.demo-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.vertical-grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.demo-card {
  padding: 18px;
  border: 1px solid #ebeef5;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.04);
}

.vertical-card {
  min-height: 220px;
}

.card-title {
  margin-bottom: 14px;
  color: #606266;
  font-size: 13px;
}

.card-meta {
  margin-top: 12px;
  color: #909399;
  font-size: 12px;
}

.card-state {
  margin-top: 6px;
  color: #409eff;
  font-size: 12px;
}

.preview-block {
  display: grid;
  gap: 8px;
  color: #606266;
  font-size: 13px;
}

.demo-badge,
.demo-icon,
.demo-extra {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  border-radius: 10px;
  font-size: 12px;
  line-height: 1;
  background: rgba(64, 158, 255, 0.12);
  color: #409eff;
}

.demo-extra {
  min-width: auto;
  background: rgba(103, 194, 58, 0.12);
  color: #67c23a;
}

@media (max-width: 1200px) {
  .demo-grid {
    grid-template-columns: 1fr;
  }
}
</style>
