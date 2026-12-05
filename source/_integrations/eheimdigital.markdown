---
description: 如何在 Home Assistant 中设置 EHEIM Digital 的说明。
ha_release: 2025.1
ha_domain: eheimdigital
---

**EHEIM Digital** {% term integration %} 集成允许您从 Home Assistant 控制 [EHEIM Digital](https://eheim.com/en_GB/aquatics/eheim-digital/) 智能水族箱设备。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
    description: "您的 EHEIM Digital 主设备的 IP 地址或主机名。默认为 `eheimdigital.local`，仅当主机名不起作用时才需要使用 IP 地址。"
    required: true
    type: string
{% endconfiguration_basic %}

## 数据更新

该集成通过 WebSocket 在本地连接到 EHEIM Digital 主设备，默认每 15 秒请求一次所有设备的数据更新。

## 如何使用此集成

您可以使用此集成直接从 Home Assistant 控制和监控您的 EHEIM Digital 水族箱设备。这包括调整温度、灯光亮度和过滤速度等设置，以及监控设备的状态。

- **接收通知**：收到重要事件的通知，例如过滤器需要维护或设备出现错误时。
- **更灵活的昼夜循环**：利用 Home Assistant 的自动化和脚本功能，为您的设备创建比 EHEIM Digital 原生界面更复杂的昼夜循环。
- **与其他设备集成**：虽然 EHEIM Digital 设备之间可以进行有限的互动（例如，EHEIM autofeeder 可以在喂食后暂停过滤泵），但此集成允许您将 EHEIM Digital 设备与其他智能家居设备结合进行自动化和控制。

## 支持的设备和实体

目前，支持以下设备和实体：

### [EHEIM classicLEDcontrol+e](https://eheim.com/en_GB/aquatics/technology/lighting-control/classicledcontrol-e/classicledcontrol-e)

#### 灯

- **亮度**：控制两个灯光通道的亮度
- **昼夜循环模式效果**：根据设备上配置的白天时间自动控制亮度

### [EHEIM thermocontrol+e](https://eheim.com/en_GB/aquatics/eheim-digital/aquarium-heaters/)

#### 气候

- **目标温度**：控制加热器的目标温度（对应 Bio 和 Smart 模式下的白天温度）
- **预设/运行模式**：在 Manual、Bio 和 Smart 模式之间切换

#### 数字（number）

- **温度偏移**：设置测量温度与实际温度之间的偏移量
- **夜间温度偏移**：设置 Bio 模式下夜间温度的偏移量

#### 时间

- **白天开始时间**：设置 Bio 模式下白天温度的开始时间
- **夜间开始时间**：设置 Bio 模式下夜间温度的开始时间

### [EHEIM classicVARIO+e](https://eheim.com/en_GB/aquatics/technology/external-filters/classicvario-e-250/classicvario-e-250)

#### 数字（number）

- **手动速度**：设置 Manual 模式下的泵速
- **白天速度**：设置 Bio 模式下白天的泵速
- **夜间速度**：设置 Bio 模式下夜间的泵速

#### 选择（select）

- **过滤模式**：设置过滤模式
  - **Manual 模式**：过滤器使用**手动速度**。
  - **Pulse 模式**：过滤器使用高脉冲和低脉冲。速度通过**高脉冲速度**和**低脉冲速度**配置。持续时间通过**高脉冲持续时间**和**低脉冲持续时间**配置。
  - **Bio 模式**：过滤器使用昼夜节律。速度通过**白天速度**和**夜间速度**配置。白天和夜间的开始时间通过**白天开始时间**和**夜间开始时间**配置。

#### 传感器

- **当前泵速**：显示当前泵速
- **距维护剩余小时数**：显示过滤器距维护的剩余时间
- **错误代码**：显示设备当前的错误代码（无错误、转子卡住、过滤器中有空气）

#### 开关

- **泵**：打开和关闭过滤泵

#### 时间

- **白天开始时间**：设置 Bio 模式下白天泵速的开始时间
- **夜间开始时间**：设置 Bio 模式下夜间泵速的开始时间

### [EHEIM professionel5e](https://eheim.com/en_GB/aquatics/technology/external-filters/professionel-5e/)

#### 数字（number）

- **高脉冲持续时间**：设置 Pulse 模式下高脉冲的持续时间
- **低脉冲持续时间**：设置 Pulse 模式下低脉冲的持续时间

#### 选择（select）

- **过滤模式**：设置过滤模式
  - **Manual 模式**：过滤器使用**手动速度**。
  - **Constant flow 模式**：过滤器使用**恒定流量速度**。
  - **Pulse 模式**：过滤器使用高脉冲和低脉冲。速度通过**高脉冲速度**和**低脉冲速度**配置。持续时间通过**高脉冲持续时间**和**低脉冲持续时间**配置。
  - **Bio 模式**：过滤器使用昼夜节律。速度通过**白天速度**和**夜间速度**配置。白天和夜间的开始时间通过**白天开始时间**和**夜间开始时间**配置。
- **手动速度**：设置 Manual 模式下的泵速
- **恒定流量速度**：设置 Constant flow 模式下的泵速
- **白天速度**：设置 Bio 模式下白天的泵速
- **夜间速度**：设置 Bio 模式下夜间的泵速
- **高脉冲速度**：设置 Pulse 模式下高脉冲的泵速
- **低脉冲速度**：设置 Pulse 模式下低脉冲的泵速

#### 传感器

- **当前泵速**：显示当前泵速
- **距维护剩余小时数**：显示过滤器距维护的剩余时间
- **运行时间**：显示运行时间
- **剩余关闭时间**：显示泵关闭后再次开启前的剩余时间
- **喂食后剩余关闭时间**：显示收到 autofeeder 信号后泵再次开启前的剩余时间

#### 开关

- **泵**：打开和关闭过滤泵

#### 时间

- **白天开始时间**：设置 Bio 模式下白天泵速的开始时间
- **夜间开始时间**：设置 Bio 模式下夜间泵速的开始时间

### [EHEIM reeflexUV+e](https://eheim.com/en_GB/aquatics/eheim-digital/uv-sterilizer/)

#### 二进制传感器

- **灯**：显示 UVC 灯当前是否点亮
- **UVC 灯已连接**：显示是否连接了 UVC 灯

#### 数字（number）

- **每日点亮时长**：设置 UV 灯的每日点亮时长
- **增压器持续时间**：设置增压器的持续时间
- **暂停持续时间**：设置暂停的持续时间

#### 选择（select）

- **运行模式**：设置运行模式
  - **Constant 模式**：UVC 灯持续点亮
  - **Daycycle 模式**：UVC 灯按昼夜循环点亮

#### 传感器

- **剩余增压时间**：显示剩余的增压持续时间
- **剩余暂停时间**：显示剩余的暂停持续时间
- **距下次维护时间**：显示灯距维护的剩余时间

#### 开关

- 激活和停用设备
- **增压器**：按**增压器持续时间**打开增压器，然后将其关闭
- **暂停**：按**暂停持续时间**暂停灯，然后取消暂停
- **专家模式**：打开和关闭专家模式

#### 时间

- **开始时间**：设置 daycycle 模式下灯的开始时间

### 所有支持的设备

#### 数字（number）

- **系统 LED 亮度**：控制系统 LED 的亮度

## 自动化

### 过滤器出错时发送通知

您可以设置一个自动化，在过滤器出错时通知您。此示例使用 `notify.notify` 服务发送通知：

{% details "Example automation to notify about filter errors" %}

```yaml
alias: Notify about filter error
description: "This automation sends a notification when the filter has an error."
mode: single
triggers:
  - trigger: state
    entity_id:
      - sensor.aquarienfilter_error_code
    to:
      - rotor_stuck
      - air_in_filter
conditions: []
actions:
  - action: notify.notify
    metadata: {}
    data:
      title: The filter has a problem!
```

{% enddetails %}

## 已知限制

- 该集成不支持上述列表之外的 EHEIM Digital 设备。更多设备将在未来的更新中添加。不过，支持将不受支持的设备作为主设备、受支持的设备作为子设备，只是不受支持的设备不会在 Home Assistant 中显示任何实体。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
