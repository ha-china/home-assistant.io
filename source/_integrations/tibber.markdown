---
description: 在 Home Assistant 中集成 Tibber 的说明。
ha_release: 0.8
ha_domain: tibber
---

**Tibber** {% term integration %} 集成为您提供一个显示当前电价的传感器（前提您是 [Tibber](https://tibber.com/) 客户）。
如果您拥有 [Tibber Pulse](https://tibber.com/no/store/produkt/pulse) 或 [Watty](https://tibber.com/se/store/produkt/watty-smart-energimatare)，它还会实时显示用电量。您将获得月度用电量、月度费用和月度峰值小时的传感器。如果您有实时电表，它每小时更新一次，否则每天更新一次。系统会生成包含每小时用电量和费用数据的统计数据，可用于[能源仪表盘](/home-assistant/docs/energy/)（其 id 为 `tibber:energy_consumption_HOMEID` 和 `tibber:energy_totalcost_HOMEID`）。如果您有发电，还会生成包含每小时发电量和收益数据的统计数据，同样可在那里使用（其 id 为 `tibber:energy_production_HOMEID` 和 `tibber:energy_profit_HOMEID`）。

目前 Home Assistant 支持以下设备类型：

- [二进制传感器](#binary-sensor)
- [通知](#notifications)
- [传感器](#sensor)

## 设置

前往 [developer.tibber.com/settings/accesstoken](https://developer.tibber.com/settings/accesstoken) 获取您的 API 令牌。


## Client ID 和 client secret（Tibber Data API）

1. 前往 Tibber 开发者门户 https://data-api.tibber.com/clients/manage。
2. 创建一个新客户端。
3. 为 Home Assistant 添加重定向 URI：
   - `https://my.home-assistant.io/redirect/oauth`

4. 保存该应用。
5. 复制 **client ID** 和 **client secret**。
6. 前往 {% my application_credentials title="**Settings** > **Devices & services** > **Application credentials**" %}，添加 Tibber 凭据，并粘贴您的 client ID 和 client secret。

{% include integrations/config_flow.md %}

## 通知

Tibber 可以通过调用 [`notify.send_message` 动作](/home-assistant/integrations/notify/)发送通知。它会向 Tibber 账户中注册的所有设备发送通知。

要使用通知，请参阅[自动化入门页面](/home-assistant/getting-started/automation/)。

### 发送消息

```yaml
actions:
  - action: notify.send_message
    data:
      entity_id: notify.tibber
      title: "Your title"
      message: "This is a message for you!"
```

## 传感器

如果您是 [Tibber](https://tibber.com/) 客户，`tibber` 传感器会提供当前电价。
您还会获得月度用电量、月度费用和月度峰值小时的传感器。
如果您拥有 Tibber Pulse，它还会实时显示用电量。

## 可用传感器

- 自午夜起累计费用（需要有效的 Tibber 电力合约）
- 自午夜起消耗的 kWh
- 自午夜起净发电量（kWh）
- 自上一个整点起净发电量（kWh）
- L1、L2 和 L3 上的电流
- 当前小时用电量估算
- 自上一个整点起消耗的 kWh
- 自午夜起平均用电量（瓦特）
- 电表最近一次正向有功寄存器状态（kWh）
- 电表最近一次反向有功寄存器状态（kWh）
- 自午夜起峰值用电量（瓦特）
- 自午夜起最小用电量（瓦特）
- 当前用电量（瓦特）
- 当前用电量（瓦特）
- 当前净发电量（A-）（瓦特）
- 总价格（能源 + 税费）
- 设备信号强度（Pulse - dB；Watty - 百分比）
- 相位 1、2 和 3 的电压
- 月度费用
- 月度净用电量
- 月度峰值小时
- 最大小时用电量的时间
- 储能荷电状态
- 储能目标荷电状态
- 剩余续航里程
- 最大充电电流
- 离线回退充电电流

## 二进制传感器

Tibber 集成提供二进制传感器。

## 可用二进制传感器


### 充电桩传感器

- 充电中：指示充电桩当前是否正在为车辆充电
- 插头：指示车辆是否已插入充电桩

### 电动车传感器

- 充电中：指示电动车当前是否正在充电
- 插头：指示电动车是否已插入

### 加热器

- 电源：指示智能插座或恒温器是否已通电

## 动作

电价通过一个返回包含价格数据的[响应数据](/home-assistant/docs/automation/action/#action-response-data)的动作来提供。

{% include integrations/actions.md %}

## 示例

在本节中，您将找到一些如何使用此传感器的实际示例。

### 电价

电价可用于创建自动化。该传感器具有 `max_price` 和 `min_price` 属性，分别表示当天的最高和最低价格。以下示例演示了当价格超过当天最高价格的 90% 时发送通知：

```yaml
- alias: "Electricity price"
  triggers:
    - trigger: time_pattern
      # Matches every hour at 1 minutes past whole
      minutes: 1
  conditions:
    - condition: template
      value_template: '{{ float(states('sensor.electricity_price_hamretunet_10')) > 0.9 * float(state_attr('sensor.electricity_price_hamretunet_10', 'max_price')) }}'
  actions:
   - action: notify.pushbullet
     data:
       title: "Electricity price"
       target: "device/daniel_telefon_cat"
       message: "The electricity price is now {{ states('sensor.electricity_price_hamretunet_10') }}"
```
