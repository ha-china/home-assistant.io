---
description: 在 Home Assistant 中使用 IQVIA 数据的说明
ha_release: 0.63
ha_domain: iqvia
---

**IQVIA** {% term integration %} 集成会从 [IQVIA](https://www.iqvia.com/) 收集并显示过敏、哮喘和疾病信息（基于美国邮政编码）。测量的数据包括：

- 过敏、哮喘和感冒/流感指数
- 趋势
- 当前展望
- 更多！

{% include integrations/config_flow.md %}

## 理解指数

任何与指数相关的传感器，其数值都介于 0.0 到 12.0 之间。这些数值对应以下人类友好的等级：

| 范围       | 等级        |
| ---------- | ----------- |
| 0.0 - 2.4  | 低          |
| 2.5 - 4.8  | 低/中       |
| 4.9 - 7.2  | 中          |
| 7.3 - 9.6  | 中/高       |
| 9.7 - 12.0 | 高          |

## 理解哮喘过敏原

多个与哮喘相关的传感器包含“前三大哮喘过敏原”的信息（即可能加重哮喘症状的刺激物）。示例数值包括：

| 污染物                  | 符号    | 更多信息                                                                               |
| ----------------------- | ------ | -------------------------------------------------------------------------------------- |
| 颗粒物（<= 2.5 μm）     | PM2.5  | [EPA：颗粒物（PM）污染](https://www.epa.gov/pm-pollution)                               |
| 颗粒物（<= 10 μm）      | PM10   | [EPA：颗粒物（PM）污染](https://www.epa.gov/pm-pollution)                               |
| 臭氧                    | O      | [EPA：臭氧污染](https://www.epa.gov/ozone-pollution)                                    |
| 二氧化硫                | SO2    | [EPA：二氧化硫（SO2）污染](https://www.epa.gov/so2-pollution)                           |
| 一氧化碳                | CO     | [EPA：室外空气中的一氧化碳（CO）污染](https://www.epa.gov/co-pollution)                 |
