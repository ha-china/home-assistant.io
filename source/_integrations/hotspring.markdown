---
description: 将 Hot Spring 水疗池集成到 Home Assistant 的说明。
ha_release: 2026.9
ha_domain: hotspring
---

**Hot Spring** {% term integration %} 集成允许您直接从 Home Assistant 监控和控制配备 **HotSpring Connected Spa Kit 2**（部件号 79994）模块的 [Hot Spring](https://www.hotspring.com/) 水疗池。

## 支持的设备

- 配备 **HotSpring Connected Spa Kit 2**（部件号 79994）本地网络模块的 Hot Spring 水疗池。

## 前提条件

1. 按照制造商的快速入门指南，在水疗池上安装并设置 **HotSpring Connected Spa Kit 2**。
2. 使用官方 **HotSpring Connected Spa** 应用程序将水疗池模块连接到您的家庭 Wi-Fi 或本地网络。
3. 确认您的 Home Assistant 实例和 Hot Spring 水疗池模块位于同一本地网络子网中。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
    description: "您的 Hot Spring HNA（Home Network Adapter，家庭网络适配器）在本地网络上的主机名或 IP 地址（例如，`192.168.1.150`）。"
{% endconfiguration_basic %}

{% note %}
在设置或重新配置集成时，请确保输入的是 **HNA**（Home Network Adapter，家庭网络适配器）的 IP 地址，而_不是_ **SNA**（Spa Network Adapter，水疗池网络适配器）的 IP 地址。
{% endnote %}

### 重新配置

如果您的 Hot Spring 水疗池的 IP 地址发生变化，请重新配置该集成：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 选择 **Hot Spring** 集成。
3. 选择 **Menu** {% icon "mdi:dots-vertical" %} > **Reconfigure**。

## 支持的功能

**Hot Spring** 集成提供以下实体：

### 二进制传感器（binary sensor）

- **Heating（加热）**
  - **描述**：指示水疗池加热器是否正在主动加热水。
- **Problem（故障）**
  - **描述**：指示水疗池上是否检测到故障或错误状态。
- **Spa connected（水疗池已连接）**
  - **描述**：指示家庭网络适配器（HNA）与水疗池网络适配器（SNA）之间的无线射频链路是否已连接。

### 灯（light）

- **Light zone（灯光区域）**
  - **描述**：控制水疗池上的一个灯光区域（每个已启用的灯光区域会创建一个实体，例如 **Light zone 1**）。支持打开和关闭灯光、调节亮度以及设置 RGB 颜色。

### 数字（number）

- **Salt output level（盐输出水平）**
  - **描述**：设置 FreshWater Salt System 的氯气生成输出水平。此控件调节氯气生成：它不会测量或添加盐（请参阅 **Salt value** 传感器）。
  - **范围**：0 到 10，以整数步进。在 0 级时，氯气生成停止。10 级为最大输出。
  - **可用性**：在安装了 FreshWater Salt System 滤芯时可用。不需要 FreshWater IQ 功能。
- **Target temperature（目标温度）**
  - **描述**：允许设置水疗池的目标水温。
  - **范围**：26 °C 至 40 °C（80 °F 至 104 °F）

### 选择（select）

- **Jet（喷嘴）**
  - **描述**：控制喷嘴泵速度（每个已启用的喷嘴泵会创建一个实体，例如 **Jet 1**）。双速喷嘴支持 **Off**、**Low** 和 **High**，单速喷嘴支持 **Off** 和 **High**。
- **Heating mode（加热模式）**
  - **描述**：控制水疗池加热器的加热运行模式（**Heat saver**、**Heat with boost**、**Auto saver**、**Auto with boost** 和 **Chill**（在安装了 CoolZone 热泵时可用））。
  - **可用性**：在水疗池硬件支持加热模式选择时可用。

### 传感器（sensor）

- **Current temperature（当前温度）**
  - **描述**：水疗池的当前水温。
- **Salt 10-day check timer（盐 10 天检查计时器）**
  - **描述**：距离下一次 10 天盐水测试提醒的剩余天数。
  - **可用性**：在安装了 FreshWater Salt System 滤芯时可用。
- **Salt cartridge age（盐滤芯使用时长）**
  - **描述**：FreshWater Salt System 滤芯已使用的天数。
  - **可用性**：在安装了 FreshWater Salt System 滤芯时可用。
- **Salt value（盐值）**
  - **描述**：从 FreshWater Salt System 读取的当前盐水平。
  - **可用性**：在安装了 FreshWater Salt System 滤芯时可用。
- **Chlorine（氯）**
  - **描述**：从 FreshWater IQ 系统读取的氯含量，单位为百万分率（ppm）。
  - **可用性**：在水疗池报告有 FreshWater IQ 系统时可用。
- **Oxidation reduction potential（氧化还原电位）**
  - **描述**：从 FreshWater IQ 系统读取的氧化还原电位，单位为毫伏（mV）。
  - **可用性**：在水疗池报告有 FreshWater IQ 系统时可用。
- **pH**
  - **描述**：从 FreshWater IQ 系统读取的 pH 值。
  - **可用性**：在水疗池报告有 FreshWater IQ 系统时可用。
- **Sensor life（传感器寿命）**
  - **描述**：FreshWater IQ 传感器的剩余寿命，以水疗池报告的百分比表示。
  - **可用性**：在水疗池报告有 FreshWater IQ 系统时可用。
- **Total apparent power（总视在功率）**
  - **描述**：根据电压和电流读数得出的所有水疗池电路的合计视在功率，单位为伏安（VA）。
  - **可用性**：在配备电流检测硬件的水疗池上可用。
- **Heater power（加热器功率）**
  - **描述**：水疗池加热器的实际功率消耗，单位为瓦（W）。
  - **可用性**：在配备电流检测硬件的水疗池上可用。
- **Small loads apparent power（小负载视在功率）**
  - **描述**：辅助电路（如循环泵、灯光和控制电子设备）消耗的视在功率，单位为伏安（VA）。
  - **可用性**：在配备电流检测硬件的水疗池上可用。
  - **备注**：[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。
- **Jets 1, 2, and blower apparent power（喷嘴 1、2 和鼓风机视在功率）**
  - **描述**：Jet 1、Jet 2 和鼓风机电路消耗的视在功率，单位为伏安（VA）。
  - **可用性**：在配备电流检测硬件的水疗池上可用。
  - **备注**：默认禁用。
- **Jet 3 apparent power（喷嘴 3 视在功率）**
  - **描述**：Jet 3 泵消耗的视在功率，单位为伏安（VA）。
  - **可用性**：在配备电流检测硬件且启用了 Jet 3 泵的水疗池上可用。
  - **备注**：默认禁用。
- **Heater current（加热器电流）**
  - **描述**：水疗池加热器消耗的电流，单位为整安培（A）。
  - **可用性**：在配备电流检测硬件的水疗池上可用。
  - **备注**：默认禁用。
- **Small loads current（小负载电流）**
  - **描述**：水疗池辅助电路消耗的电流，单位为整安培（A）。
  - **可用性**：在配备电流检测硬件的水疗池上可用。
  - **备注**：默认禁用。
- **Jets 1, 2, and blower current（喷嘴 1、2 和鼓风机电流）**
  - **描述**：Jet 1、Jet 2 和鼓风机电路消耗的电流，单位为整安培（A）。
  - **可用性**：在配备电流检测硬件的水疗池上可用。
  - **备注**：默认禁用。
- **Jet 3 current（喷嘴 3 电流）**
  - **描述**：Jet 3 泵消耗的电流，单位为整安培（A）。
  - **可用性**：在配备电流检测硬件且启用了 Jet 3 泵的水疗池上可用。
  - **备注**：默认禁用。
- **Control box version（控制盒版本）**
  - **描述**：水疗池控制盒的固件版本。
  - **备注**：默认禁用。
- **FreshWater Salt System version（FreshWater Salt System 版本）**
  - **描述**：FreshWater Salt System 模块的固件版本。
  - **备注**：默认禁用。在检测到 FreshWater Salt System 时可用。
- **Wi-Fi dongle version（Wi-Fi 加密狗版本）**
  - **描述**：Wi-Fi 加密狗的固件版本。
  - **备注**：默认禁用。

## Hot Spring 自动化示例

以下是一些帮助您入门的示例。

{% include docs/paste_yaml_tip.md %}

### 10 天盐检查计时器到期时通知

当 10 天检查计时器到期时，收到使用盐测试条测试 Hot Spring 水疗池水质的提醒。

{% details "Example YAML configuration" %}

{% example %}
automation: |
  alias: "Notify when 10-day salt check is due"
  description: "Send a notification when the 10-day salt check timer reaches 0 days."
  triggers:
    - trigger: numeric_state
      entity_id: sensor.hot_spring_salt_10_day_check_timer
      below: 1
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.notify
      data:
        title: "Hot Spring spa"
        message: "The 10-day salt water test timer has expired. Please test your spa water with a test strip."
{% endexample %}

{% enddetails %}

### 水疗池达到目标温度时通知

当水疗池水温达到所需的目标温度并可供使用时，收到通知。

{% details "Example YAML configuration" %}

{% example %}
automation: |
  alias: "Notify when spa reaches target temperature"
  description: "Send a notification when the spa water temperature reaches the target temperature."
  triggers:
    - trigger: numeric_state
      entity_id: sensor.hot_spring_current_temperature
      above: 101
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.notify
      data:
        title: "Hot Spring spa"
        message: "The spa is ready! Current water temperature is {{ states('sensor.hot_spring_current_temperature') }} °F."
{% endexample %}

{% enddetails %}

## 数据更新

**Hot Spring** 集成使用本地 {% term polling %} 直接从本地网络上的水疗池模块获取状态更新。

## 已知限制

### 视在功率和实际功率测量

水疗池控制板通过电压乘以电流来计算电路功率，而不测量功率因数。由于水疗池加热器是纯阻性负载，**Heater power** 报告以瓦（W）为单位的实际功率，可直接用于[能源仪表盘](/home-assistant/docs/energy/)或与 [Integral](/home-assistant/integrations/integration/) 辅助元素一起使用来估算加热能耗。泵电机和辅助电子设备的功率因数不为 1，因此 **Small loads apparent power**、**Jets 1, 2, and blower apparent power**、**Jet 3 apparent power** 和 **Total apparent power** 以伏安（VA）为单位的视在功率报告，无法直接添加到 **Energy** 仪表盘。

## 故障排除

### 无法连接到 Hot Spring 水疗池

如果 Home Assistant 无法建立与您的 Hot Spring 水疗池的连接：

- 确保您的 Hot Spring 水疗池模块已通电并连接到本地网络。
- 确认您使用的是 **HNA**（Home Network Adapter，家庭网络适配器）的 IP 地址，而_不是_ **SNA**（Spa Network Adapter，水疗池网络适配器）的 IP 地址。
- 确认您可以在本地网络路由器的客户端列表中找到该设备。
- 仔细检查输入的 IP 地址或主机名是否正确，并且可以从您的 Home Assistant 实例访问。
- 重启 Hot Spring 水疗池模块，并在 Home Assistant 中重新加载集成。

### 缺少 FreshWater IQ 传感器

如果 FreshWater IQ 传感器实体未出现：

- 确认 FreshWater IQ 系统已安装在水疗池上，并已在 Hot Spring 应用程序中启用。
- 确认水疗池向家庭网络适配器报告 FreshWater IQ 状态；只有在水疗池报告 FreshWater IQ 数据后才会创建传感器实体。
- 检查水疗池的水质读数是否在 Hot Spring 应用程序中可见。

### 缺少功率和电流传感器

如果功率或电流传感器实体未出现：

- 确认您的水疗池使用配备电流检测硬件的控制板。没有电流传感器的入门级控制板不会创建功率或电流实体。
- 检查该实体是否默认被禁用。只有 **Total apparent power** 和 **Heater power** 默认启用；七个按电路划分的功率和电流诊断实体必须先[手动启用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)才会出现。
- 如果缺少 **Jet 3 apparent power** 和 **Jet 3 current**，请确认水疗池上已启用 Jet 3，因为这些实体仅在 Jet 3 存在且已启用时才会创建。

## 诊断

Hot Spring {% term integration %} 集成提供诊断功能以帮助排除故障。下载内容包括：

- 已脱敏的配置条目数据
- 水疗池硬件信息和固件版本
- 水疗池加热器、喷嘴、鼓风机、灯光、清洁周期、水疗池锁定、水护理、FreshWater IQ、节能计划、连接状态和测试指标的当前状态和遥测数据

敏感信息（如主机名、IP 地址和 MAC 地址）会被脱敏。

要下载诊断信息：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 选择 **Hot Spring** 集成。
3. 在集成条目上打开三点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **Download diagnostics**。

报告问题时请附上下载的文件。更多信息，请参阅[下载诊断信息](/home-assistant/docs/configuration/troubleshooting/#download-diagnostics)。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
