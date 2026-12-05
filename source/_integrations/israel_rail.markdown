---
description: 在 Home Assistant 中集成以色列铁路出行时刻表数据的说明。
ha_release: 2024.8
ha_domain: israel_rail
---

**Israel Railways** {% term integration %} 将为您提供从以色列铁路的某一地点前往另一地点的接下来三班出发时间。

{% include integrations/config_flow.md %}

公共时刻表数据来自 [Israel rail](https://www.rail.co.il)。

## 传感器

对于每条已配置的线路，该集成会为接下来三班即将出发的列车创建一组传感器。第一班列车的传感器没有 `+N` 后缀。第二班和第三班分别标记为 `+1` 和 `+2`。

- **Departure / Departure +1 / Departure +2**
  - **描述**：从起始站出发的计划出发时间。
- **Platform / Platform +1 / Platform +2**
  - **描述**：列车在起始站出发的站台。
- **Train number / Train number +1 / Train number +2**
  - **描述**：执行该线路的列车标识。
- **Trains / Trains +1 / Trains +2**
  - **描述**：该线路涉及的列车数量（直达线路为 1，需要换乘时则更多）。
- **Departure delay / Departure delay +1 / Departure delay +2**
  - **描述**：出发延误的分钟数，基于 Israel Rail 的实时数据。

如果某个出发时间已经过去，该线路将被跳过。传感器只会显示即将出发的班次。

### 定义自定义轮询间隔

{% include common-tasks/define_custom_polling.md %}
