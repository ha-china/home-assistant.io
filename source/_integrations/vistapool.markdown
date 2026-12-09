---
description: 通过 Vistapool 云 API 监控和控制兼容 Vistapool 的泳池控制器。
ha_release: 2026.6
ha_domain: vistapool
---

**Vistapool** 集成将 Home Assistant 连接到**兼容 Vistapool 的泳池控制器**，包括 AquaRite、Vistapool、Sugar Valley、Poolwatch、Kripsol 和 Dagen 设备。

它通过实时推送更新（无需轮询）与官方 Vistapool 云 API 通信，让您可以即时查看和控制泳池设备。

### 使用场景

Vistapool 将您的泳池控制器变成一个实时数据源和一个可以与家中其他部分联动的遥控器。设置完成后，您可以随时关注水质情况，在需要处理问题时收到通知，并自动化日常任务。典型用途包括：

- 在仪表盘上查看水温、pH、ORP（氧化还原电位）和氯产量。
- 当 pH 或氯偏离健康范围时收到通知。
- 通过任意自动化让泳池灯循环切换其内置的颜色秀。
- 将泳池状态与家中其他设备结合，例如在高负载电器运行时关闭过滤泵。

当您的泳池控制器的 Wi-Fi 模块加入网络时，Home Assistant 会自动检测到它并提示您设置该集成。您只需输入 Vistapool 云账户凭据即可完成。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Vistapool Username:
  description: "您的 Vistapool 云账户的电子邮箱地址。与该账户关联的所有泳池都会自动添加。"
Password:
  description: "您的 Vistapool 云账户的密码。"
{% endconfiguration_basic %}

## 前提条件

- 一台受支持的兼容 Vistapool 的泳池控制器
- 一个已连接互联网的 Wi-Fi 模块
- 控制器必须已关联到您的 Vistapool 云账户

## 支持的设备

任何兼容 Vistapool 云平台的泳池控制器，包括：

- AquaRite
- Vistapool
- Sugar Valley
- Poolwatch
- Kripsol
- Dagen

## 支持的功能

**Vistapool** 集成提供以下实体。

### 开关

该集成提供以下开关实体（{% term entities %}），按其控制的对象分组。

#### 泳池设备

- **Filtration**（过滤）：打开或关闭过滤泵。
- **Relay 1**、**Relay 2**、**Relay 3**、**Relay 4**：切换控制器上的四个通用继电器输出。当控制器当前正在驱动该继电器时，即使开关上次被设置为相反状态，该开关也会显示为开启。这对于需要反映实际继电器状态（而不仅仅是最后发送的命令）的自动化非常有用。

#### 电解/水解电池

如果您的控制器安装了水解或电解模块，则可以使用这些功能。

- **Electrolysis cover**（电解盖板）：启用盖板模式下的产量降低（在泳池盖板关闭时降低电池输出）。
- **Electrolysis boost**（电解增强）：启用冲击氯化的增强投加。

#### 模式切换

- **Heating climate**（加热气候模式）：将加热切换到气候模式。仅当您的控制器支持 Heat 模式时可用。
- **Smart mode freeze**（智能模式防冻）：在 Smart 过滤模式下启用防冻保护。仅当您的控制器支持 Smart 模式时可用。

### 按钮

该集成提供以下按钮。

- **Sync time**（同步时间）：将控制器的时钟设置为 Home Assistant 当前的本地时间。控制器使用自己的时钟运行过滤间隔和灯光计划，而该时钟会随时间漂移，因此您的计划可能会偏差几分钟。选择此按钮可使时钟重新同步。它显示在设备页面的 **Configuration**（配置）部分下。
- **LED next color**（LED 下一颜色）：将 LED 灯具切换到下一个颜色。该集成会短暂关闭泳池灯然后重新打开（如果灯原本是关闭的，则仅打开它）。物理灯具会将这次断电重启解释为颜色切换信号，就像 Vistapool 应用 **Illumination**（照明）屏幕中 **LED Color** 下的 **Next** 按钮一样。仅当您的控制器报告有 LED 灯具时可用。

#### 示例

以下自动化展示了如何将泳池状态接入家中其他部分。请将实体 ID 替换为您的控制器所提供的实体 ID。

当氯产量下降时通知，这通常意味着盐位或电池需要处理：

{% example %}
automation: |
  alias: "Pool: low chlorine production"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.my_pool_electrolysis
      below: 5
      for:
        minutes: 30
  actions:
    - action: notify.persistent_notification
      data:
        title: "Pool chlorine low"
        message: "The salt cell is producing less than 5 gr/h. Check salt level or clean the cell."
{% endexample %}

当 pH 偏离健康范围时通知：

{% example %}
automation: |
  alias: "Pool: pH out of range"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.my_pool_ph
      below: 7.0
    - trigger: numeric_state
      entity_id: sensor.my_pool_ph
      above: 7.6
  actions:
    - action: notify.persistent_notification
      data:
        title: "Pool pH out of range"
        message: "pH is {{ states('sensor.my_pool_ph') }}. Healthy range is 7.0 to 7.6."
{% endexample %}

每天日落时将泳池灯切换到下一个颜色：

{% example %}
automation: |
  alias: "Pool: advance LED color at sunset"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: button.press
      target:
        entity_id: button.my_pool_led_next_color
{% endexample %}

### 传感器

该集成提供以下传感器：

- **Water temperature**（水温）：当前泳池水温
- **pH**：当前 pH 水平（如果安装了 pH 模块）
- **ORP / Rx**：以 mV 为单位的氧化还原电位（如果安装了 Rx 模块）
- **Chlorine (Cl)**：氯水平（如果安装了 Cl 模块）
- **CD**：电导率水平（如果安装了 CD 模块）
- **UV**：UV 模块读数（如果安装了 UV 模块）
- **Electrolysis / Hydrolysis**：以 gr/h 为单位的当前产量水平
- **Filtration intel time**：Intel 模式下的每日运行时间
- **Wi-Fi signal strength**：控制器 RSSI（诊断类，[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)）

### 二进制传感器

该集成提供以下二进制传感器，按其报告的内容分组。

#### 泳池设备状态

- **Filtration**：过滤泵是否正在运行
- **Backwash**：反冲洗循环是否正在进行
- **Heating**：加热继电器是否开启
- **pH acid pump**：酸投加泵当前是否处于活动状态（如果安装了 pH 模块）
- **pH base pump**：碱投加泵当前是否处于活动状态（如果安装了 pH 模块）
- **Chlorine pump**：氯投加泵当前是否处于活动状态（如果安装了氯模块）
- **Redox pump**：氧化还原投加泵当前是否处于活动状态（如果安装了氧化还原模块）
- **Hidro cover reduction**：由于盖板关闭，电池是否正在以降低的输出运行（如果安装了水解/电解模块）

#### 报警和故障

- **pH pump alarm**：pH 泵投加报警（如果安装了 pH 模块）
- **Hidro flow**：电池上的流量报警（如果安装了水解/电解模块）
- **Hidro FL2**：氯模块报告的次级流量报警（如果同时安装了水解/电解模块和氯模块）
- **Electrolysis low** / **Hydrolysis low**：产量已降至配置的阈值以下。名称反映您的控制器报告的是哪种电池技术（如果安装了水解/电解模块）
- **Dosing tank**：至少一个已安装的投药箱报告液位过低（如果安装了任何化学投加模块）

#### 诊断实体

这些实体（{% term entities %}）默认禁用，可让您通过模板判断控制器上安装了哪些模块。

- **Conductivity module**
- **Chlorine module**
- **Redox module**
- **pH module**
- **Hidro module**
- **IO module**

要使用任何诊断实体，请在 {% my entities title="**Settings** > **Devices & services** > **Entities**" %} 中启用它们。

## 灯光

该集成将通过控制器接线的泳池灯作为标准 Home Assistant 实体（{% term entity %}）公开，因此您可以从任何仪表盘、语音助手或自动化中控制它。控制器将灯视为简单的开/关输出。API 不报告亮度和颜色，因此也不会公开。

- **Pool light**：打开或关闭泳池灯。

如果您的控制器支持灯光计划，您还可以让它按计划运行灯光。请参阅[选择项](#selects)下的 **Light mode**。

### 数字

该集成提供以下可调数值，按其配置的内容分组。每个数值都作为配置实体（{% term entity %}）公开，因此它们显示在设备页面的 **Configuration**（配置）部分下，而不是主控制区中。

#### 化学设定点

- **Redox setpoint**：以 mV 为单位的目标氧化还原电位（500–800）。如果安装了氧化还原模块则可用。
- **pH minimum**：pH 目标窗口的下限（6.00–8.00）。如果安装了 pH 模块则可用。
- **pH maximum**：pH 目标窗口的上限（6.00–8.00）。如果安装了 pH 模块则可用。
- **Electrolysis setpoint**：以 g/h 为单位的目标电池产量。最大值从电池硬件报告的最大值读取，因此滑块会自动适应不同尺寸的电池。如果安装了水解或电解模块则可用。

#### 温度目标

- **Intel temperature**：INTEL 过滤模式使用的目标温度（5–40 °C）。
- **Heating minimum temperature**、**Heating maximum temperature**：HEAT 模式温度范围的下限和上限（各为 5–40 °C）。仅当您的控制器支持 HEAT 模式时可用。
- **Smart minimum temperature**、**Smart maximum temperature**：SMART 模式温度范围的下限和上限（各为 5–40 °C）。仅当您的控制器支持 SMART 模式时可用。

### 选择项

该集成提供以下选择实体（{% term entities %}），按其控制的对象分组。每个都作为配置实体（{% term entity %}）公开，因此它们显示在设备页面的 **Configuration**（配置）部分下，而不是主控制区中。

#### 过滤模式和速度

- **Pump mode**：过滤泵如何决定何时运行。选项包括 `manual`、`auto`、`heat`（加热激活时运行）、`smart`（Smart 过滤模式）和 `intel`（Intel 过滤模式）。
- **Pump speed**：泵在手动模式下运行时使用的速度。选项包括 `slow`、`medium` 和 `high`。

#### 定时器速度

控制器有三个独立的定时器槽位。每个槽位允许您选择该槽位激活时泵应使用的速度。

- **Filtration timer speed 1**：第一个定时器槽位使用的速度。选项包括 `slow`、`medium` 和 `high`。
- **Filtration timer speed 2**：同上，用于第二个槽位。
- **Filtration timer speed 3**：同上，用于第三个槽位。

#### 灯光计划

如果您的控制器支持灯光计划，您可以让它按自己的计划运行泳池灯，而无需手动切换灯光。

- **Light mode**：泳池灯的驱动方式。选择 `off` 或 `on` 可直接控制，或选择 `auto` 将控制权交还给控制器的计划。
- **Light schedule frequency**：计划重复的频率。选项包括 `daily` 和 `weekly`。

### 时间

上述三个定时器槽位中的每一个都在开始时间和结束时间之间运行。这些时间实体（{% term entities %}）让您可以直接从 Home Assistant 调整过滤计划，因此无需打开 Vistapool 应用即可调整槽位。每个都作为配置实体（{% term entity %}）公开，因此它们显示在设备页面的 **Configuration**（配置）部分下，而不是主控制区中。

- **Filtration interval 1 start**、**Filtration interval 1 end**：第一个定时器槽位的开始和结束时间。
- **Filtration interval 2 start**、**Filtration interval 2 end**：同上，用于第二个槽位。
- **Filtration interval 3 start**、**Filtration interval 3 end**：同上，用于第三个槽位。

如果您的控制器支持灯光计划，还有两个时间实体用于设置当 **Light mode** 设置为 `auto` 时泳池灯的运行窗口。

- **Light schedule start**、**Light schedule end**：灯光计划的开始和结束时间。该窗口可以跨午夜，例如从 22:00 到 01:00。

## 数据更新

Vistapool 使用实时**云推送**。Home Assistant 只需订阅一次 Vistapool 云，控制器就会在每次变化发生时进行流式传输，因此仪表盘和自动化会在物理事件发生后一两秒内做出反应，无需固定的轮询间隔。

当连接断开时，集成会以指数退避方式自动重新连接。连接断开期间实体会显示为**不可用**，并在流恢复后立即恢复。

## 已知限制

- 该集成需要有效的互联网连接，因为它通过 Vistapool 云 API 通信
- 传感器的可用性取决于控制器上实际安装了哪些模块

## 故障排除

### 实体显示“不可用”

请检查您的互联网连接，并在 Vistapool 应用中确认控制器在线。连接恢复后，集成将自动重新连接。

### 出现重新认证通知

Vistapool 不再接受您存储的密码。选择该通知以重新输入密码并恢复连接。您的用户名保持不变。

### 实体未更新

该集成使用实时云推送。如果更新停止，请尝试从 {% my integrations title="**Settings** > **Devices & services**" %} 重新加载集成。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
