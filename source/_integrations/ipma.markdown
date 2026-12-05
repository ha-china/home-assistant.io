---
description: 关于如何将 Instituto Português do Mar e Atmosfera 天气状况集成到 Home Assistant 的说明。
ha_release: 0.72
ha_domain: ipma
---

**IPMA** {% term integration %} 使用 [Instituto Português do Mar e Atmosfera](https://www.ipma.pt/) 作为当前和预报气象数据的来源。

目前 Home Assistant 支持以下设备类型：

- 传感器（sensor）
  - 您所在地区的火灾风险
  - 您所在地区的紫外线指数
  - 您所在地区的天气警报
- 天气（weather）（当前状态和预报）

{% include integrations/config_flow.md %}

天气实体提供 *每小时*（72小时）和 *每日*（10天）两种预报。

## 天气警报传感器

天气警报传感器显示您所在地区当前生效的最严重的 IPMA 天气警报。其状态为 `green`、`yellow`、`orange` 或 `red` 之一，其中 `green` 表示当前没有生效的警报。IPMA 已发布但尚未开始的警报不会被纳入考虑。

当有警报生效时，传感器具有以下属性：

| 属性 | 描述 |
| --------- | ----------- |
| `awarenessTypeName` | 警报类型，例如 `Precipitação` 或 `Vento`。 |
| `awarenessLevelID` | 警报级别。 |
| `text` | 来自 IPMA 的警报描述。 |
| `startTime` | 警报开始时间，UTC。 |
| `endTime` | 警报结束时间，UTC。 |
| `idAreaAviso` | 地区的 IPMA 代码，例如 Leiria 的 `LRA`。 |
