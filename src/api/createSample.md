- /web/createSample/getList

requrst

```json
{
  "size": 15,
  "current": 1,
  "payload": {}
}
```

response

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "total": 2000,
    "list": [
      {
        "id": 1,
        "委托编码": "123456",
        "质检物料名称": "PB块(二类)",
        "是否加急": "0", // 0: 否, 1: 是
        "检验项目": "FCad、SiO2、CaO、金属铝、MgO", // 化学：FCad、SiO2、CaO、金属铝、MgO；物理：粒度、成分；生物：生物指标
        "样品名称": "成份", // 成分、粒度、样品名称
        "取样完成时间": "2023-08-01 10:00:00",
        "一次加密时间": "2023-08-01 10:00:00",
        "接样时间": "2023-08-01 10:00:00",
        "共享备注": "共享备注内容",
        "制样要求": "制样要求内容"
      },
      // 其他数据项...
    ]
  }
}

- /web/createSample/getDetail/${sampleId}

requrst

```json
{
  "sampleId": 1
}
```

response

```json
{
  "code": 200,
  "msg": "success",
  "data": [{
    "id": 1,
    "样品编码": "S00001",
    "样品名称": "成份", // 成分、粒度、样品名称
    "制样类型": "化学", // 化学、物理、生物
    "检验项目": "FCad、SiO2、CaO、金属铝、MgO", // 化学：FCad、SiO2、CaO、金属铝、MgO；物理：粒度、成分；生物：生物指标
    "备注": "备注内容",
    "制样状态": "0", // 0: 待制样, 1: 已制样
    "退回原因": "退回原因内容"
  }]
}
```

- /web/createSample/getAllProject

requrst

```json
{
}
```

response

```json
{
  "code": 200,
  "msg": "success",
  "data":  [
      {
        "id": 1,
        "项目名称": "项目1",
        "项目编码": "P00001",
        "项目类型": "化学", // 化学、物理、生物
        "检验项目": "FCad、SiO2、CaO、金属铝、MgO", // 化学：FCad、SiO2、CaO、金属铝、MgO；物理：粒度、成分；生物：生物指标
        "样品名称": "成分" // 成分、粒度、样品名称
      },
      // 其他数据项...
    ]
}
```