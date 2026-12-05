---
description: 将 Nissan Leaf 集成到 Home Assistant 的说明。
ha_release: 0.89
ha_domain: nissan_leaf
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Nissan Leaf** {% term integration %} 集成提供了与 [NissanConnect EV](https://www.nissan.co.uk/dashboard.html) 云服务的集成。NissanConnect EV 之前称为 Nissan Carwings。

{% important %}
`nissan_leaf` {% term integration %} 仅适用于 2019 年之前的 Nissan 车辆。较新的车辆无法使用此集成。

Nissan 已于 2026 年 3 月 30 日在英国和欧洲停止为该集成所支持的车辆提供 NissanConnect EV 服务。因此，此集成不再适用于英国和欧洲的 NissanConnect EV 账户。
{% endimportant %}

该 {% term integration %} 提供：

- 用于电池状态、续航里程和充电状态的传感器。
- 用于启动和停止空调控制的开关。
- 用于请求车辆开始充电的按钮。
- 用于向车辆请求更新的动作。

## 配置

要在您的安装中使用 Nissan Leaf，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
nissan_leaf:
  username: "YOUR_USERNAME"
  password: "YOUR_PASSWORD"
  region: "YOUR_REGION"
```

{% configuration %}
username:
  description: 与您的 NissanConnect EV 账户关联的用户名。请用引号括起来。
  required: true
  type: string
password:
  description: 您的 NissanConnect EV 账户的密码。请用引号括起来。
  required: true
  type: string
region:
  description: NissanConnect EV 账户注册所在的区域。应为以下之一：NE（欧洲）、NNA（美国）、NCI（加拿大）、NMA（澳大利亚）、NML（日本）。
  required: true
  type: string
update_interval:
  description: 当空调关闭且车辆未在充电时的更新间隔。可以以任何时间单位设置（例如分钟、小时、天！）。设置过短的间隔会导致服务更频繁地刷新，并可能对您的 12V 电池产生负面影响。
  required: false
  default: 1 hour
  type: time
update_interval_charging:
  description: 充电时的更新间隔（以分钟为单位）。
  required: false
  default: 15
  type: time
update_interval_climate:
  description: 空调开启时的更新间隔（以分钟为单位）。
  required: false
  default: 5
  type: time
{% endconfiguration %}

## 完整配置示例

一个用于设置更新间隔的更高级示例：

```yaml
# Example configuration.yaml entry
nissan_leaf:
  username: "YOUR_USERNAME"
  password: "YOUR_PASSWORD"
  region: "YOUR_REGION"
  update_interval:
    hours: 1
  update_interval_charging:
    minutes: 15
  update_interval_climate:
    minutes: 5
  force_miles: true
```

## 开始充电

您可以使用 `button.press` 动作向 Nissan 服务器发送开始充电的请求。车辆必须已插入充电线！

```yaml
- action: button.press
  target:
    entity_id: button.start_NICKNAME_charging    # replace
```

## 使用自动化按需更新

您还可以使用 `nissan_leaf.update` 动作请求按需更新。要几乎完全通过该动作进行更新，请在集成配置中将 `update_interval` 设置为较高的值。该动作需要如上所述提供 VIN 号。

```yaml
- id: update_when_driver_not_home
  alias: "Update when driver not home"
  initial_state: on
  triggers:
    - trigger: time_pattern
      minutes: "/30"
  conditions:
    - condition: state
      entity_id: device_tracker.drivername   # replace
      state: "not_home"
  actions:
    - action: nissan_leaf.update
      data:
        vin: "1HGBH41JXMN109186"             # replace
```

## 提示

- 更新间隔最短为两分钟。
- 请求更新会消耗 12V 电池的少量电量。当车辆未插入充电线时，12V 电池由主动力电池充电。如果车辆长时间保持插入状态，或者主动力电池电量很低，12V 电池可能会逐渐放电。过短的更新间隔可能导致 12V 电池耗尽。当 12V 电池耗尽时，车辆将无法启动。_请勿将更新间隔设置得过低。使用风险自负。_
- 此集成与 Nissan 服务器通信，然后由服务器与车辆通信。车辆与 Nissan 服务器之间的通信非常缓慢，从车辆获取信息最多需要五分钟，因此默认轮询间隔设置为一小时，以免使连接过载。
- 来自 Nissan 服务器的响应分别针对电池/续航里程、空调控制和位置单独接收。`updated_on` 属性将显示上次从服务器获取数据的时间。还有单独的属性用于指示 `next_update` 的计划时间以及 `update_in_progress` 是否正在进行。`nissan_leaf.update` 动作将重置 `next_update` 属性。
- Nissan API 不允许远程停止充电。
- Nissan 服务器历来不太稳定，因此在报告错误之前，请先确认官方 Nissan Leaf 应用/网站是否正常工作。
- 在英国，Carwings 的截止车型是 16 年款 24 kWh 和 65 年款 30 kWh。此之后的车辆使用 NissanConnect。
- 自 2019 年 7 月 25 日起，MyCarFinder API 已不再可用，因此已移除 device_tracker 支持。

请使用以下日志配置报告错误。

```yaml
logger:
  default: critical
  logs:
    homeassistant.components.nissan_leaf: debug
    homeassistant.components.binary_sensor.nissan_leaf: debug
    homeassistant.components.button.nissan_leaf: debug    
    homeassistant.components.sensor.nissan_leaf: debug
    homeassistant.components.switch.nissan_leaf: debug
```
