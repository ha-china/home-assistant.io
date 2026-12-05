---
description: 在 Home Assistant 中使用 AirVisual 数据的说明
ha_release: 0.53
ha_domain: airvisual
---

**AirVisual Cloud** 集成会查询 [AirVisual](https://www.iqair.com) 云端 API 以获取空气质量数据。数据可以通过经纬度或城市/州/国家来收集。

## 使用 AirVisual Cloud API

AirVisual API 密钥可以在[这里](https://dashboard.iqair.com/personal/api-keys)获取。请注意，该平台是使用"Community"（社区）套餐设计的；"Startup"（初创）和"Enterprise"（企业）套餐的密钥应该仍可正常使用，但实际结果可能有所不同（或完全无法使用）。

Community API 密钥有效期为 12 个月，之后将会过期。届时您必须返回 AirVisual 网站，删除旧密钥，按照相同步骤创建新密钥，并使用新密钥更新您的配置。

{% note %}

"Community" API 密钥每月限制 10,000 次调用。为了支持将同一个 API 密钥用于多个地理位置，`airvisual` 集成会自动"重新调整"API 调用之间的时间间隔，以避免超出调用限制。

例如：

- 一个集成实例：每 5 分钟调用一次 API
- 两个集成实例：每 10 分钟调用一次 API
- 以此类推。

{% endnote %}

{% include integrations/config_flow.md %}

## 确定城市/州/国家

除了使用经纬度之外，AirVisual 集成还可以配置为使用城市/州/国家组合。要轻松确定特定位置的正确值，请使用 [AirVisual 地区目录](https://www.iqair.com/world-air-quality)。当您浏览到想要查询的特定城市后，记下面包屑导航标题，其格式为 `country > state/region > city`。

例如，巴西圣保罗（Sao Paulo, Brazil）显示的面包屑标题为 `Brazil > Sao Paulo > Sao Paulo`。因此，在 UI 中应使用的值为：

- 城市：`Sao Paulo`
- 州：`Sao Paulo`
- 国家：`Brazil`

## 传感器类型

配置完成后，该平台将为每种空气质量标准创建三个传感器：

### 空气质量指数

- **描述：** 该传感器显示数值形式的空气质量指数（AQI），这是衡量空气整体"健康"状况的指标。
- **传感器名称示例：** `sensor.chinese_air_quality_index`
- **传感器值示例：** `32`
- **说明：**

AQI | 状态 | 描述
------- | :----------------: | ----------
0 - 50  | **优（Good）** | 空气质量被认为令人满意，空气污染带来的风险很小或没有风险
51 - 100  | **良（Moderate）** | 空气质量可以接受；但对于某些污染物，对空气污染异常敏感的极少数人可能存在中等程度的健康隐患
101 - 150 | **对敏感人群不健康（Unhealthy for Sensitive Groups）** | 敏感人群的成员可能出现健康影响。一般公众不太可能受到影响
151 - 200 | **不健康（Unhealthy）** | 所有人都可能开始出现健康影响；敏感人群的成员可能出现更严重的健康影响
201 - 300 | **非常不健康（Very unhealthy）** | 紧急状况的健康警告。全体人群都更有可能受到影响
301+ | **危险（Hazardous）** | 健康警报：所有人都可能出现更严重的健康影响

### 空气污染等级

- **描述：** 该传感器显示当前 AQI 对应的`状态`（来自上表）。
- **传感器名称示例：** `sensor.us_air_pollution_level`
- **传感器值示例：** `Moderate`

### 主要污染物

- **描述：** 该传感器显示当前数值最高的污染物。
- **传感器名称示例：** `sensor.us_main_pollutant`
- **传感器值示例：** `PM2.5`
- **说明：**

污染物 | 符号 | 更多信息
------- | :----------------: | ----------
颗粒物（<= 2.5 μm） | PM2.5 | [EPA：颗粒物（PM）污染](https://www.epa.gov/pm-pollution)
颗粒物（<= 10 μm） | PM10 | [EPA：颗粒物（PM）污染](https://www.epa.gov/pm-pollution)
臭氧 | O | [EPA：臭氧污染](https://www.epa.gov/ozone-pollution)
二氧化硫 | SO2 | [EPA：二氧化硫（SO2）污染](https://www.epa.gov/so2-pollution)
一氧化碳 | CO | [EPA：室外空气中的一氧化碳（CO）污染](https://www.epa.gov/co-pollution)
