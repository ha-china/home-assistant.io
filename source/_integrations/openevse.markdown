---
description: 将 OpenEVSE 充电桩与 Home Assistant 集成的说明。
ha_release: 0.38
ha_domain: openevse
---

**OpenEVSE** {% term integration %} 可将您的 Home Assistant 安装连接到运行 OpenEVSE Wi-Fi 固件的 [OpenEVSE](https://www.openevse.com/) 电动汽车充电桩。该集成通过家庭网络在本地与充电桩通信，因此无需互联网连接，也无需云账户即可工作。

使用该集成可以监控您的 <abbr title="electric vehicle">EV</abbr> 充电会话、跟踪[能源仪表盘](/home-assistant/home-energy-management)的能耗、调整充电电流，并在自动化中对充电桩状态变化做出响应。

## 使用场景

OpenEVSE 集成在以下场景中非常有用：

- 跟踪每次充电会话消耗的电量，并将其输入[能源仪表盘](/home-assistant/home-energy-management)，以查看您家庭电动汽车充电成本随时间的变化。
- 在用电高峰时段降低充电速率，在低谷电价开始时再调高。
- 将充电速率与太阳能电池板产生的剩余电力相匹配，让您的汽车尽可能使用清洁能源充电。
- 当汽车插入充电枪、充电开始或结束、或充电桩报告故障时收到通知。
- 当其他大功率负载（如烤箱或热泵）运行时暂停充电，以保持在电力服务的限额之内。

## 支持的设备

该集成支持在 ESP8266 或 ESP32 Wi-Fi 模块上运行官方 [OpenEVSE Wi-Fi 固件](https://github.com/OpenEVSE/openevse_esp32_firmware)的 OpenEVSE 充电桩。Wi-Fi 模块提供了该集成所使用的本地 HTTP API 和 WebSocket 接口。

OpenEVSE Advanced 系列充电桩已知可与该集成配合使用。如果您的充电桩运行 OpenEVSE Wi-Fi 固件并能在浏览器中显示本地 Web 界面，则预计可与该集成配合使用。

### 不支持的设备

以下设备不受支持：

- 没有 Wi-Fi 模块的 OpenEVSE 充电桩，因为它们没有可用于通信的网络接口。
- 不提供现代 HTTP API 的旧版 OpenEVSE Wi-Fi 固件。如果本地 Web 界面不显示电量总计或状态页面，请先更新固件。

## 前提条件

- OpenEVSE 充电桩与 Home Assistant 处于同一网络中。

{% include integrations/config_flow.md %}

在大多数情况下，充电桩会被自动发现并显示为新发现的设备。如果自动发现未找到您的充电桩，您可以通过输入其 IP 地址或主机名手动添加。

{% configuration_basic %}
Host:
  description: "OpenEVSE 充电桩在本地网络中的 IP 地址或主机名，例如 `192.168.1.50` 或 `openevse.local`。这与您在浏览器中打开 OpenEVSE Web 界面所用的地址相同。"
Username:
  description: "OpenEVSE Web 界面的用户名。仅当您在充电桩上启用了身份验证时才需要。如果未设置用户名，请留空。"
Password:
  description: "OpenEVSE Web 界面的密码。仅当您在充电桩上启用了身份验证时才需要。如果未设置密码，请留空。"
{% endconfiguration_basic %}

如果充电桩上的凭据日后发生更改，Home Assistant 会提示您通过重新身份验证流程重新输入凭据，而无需移除并重新添加集成。

## 支持的功能

该集成为每个充电桩在 Home Assistant 中添加一个设备，并提供以下实体。部分实体[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)以保持设备页面整洁。如有需要，您可以从设备页面启用它们。

### 传感器

充电与会话信息：

- **充电状态**：充电桩报告的当前状态，例如 `Not connected`、`Connected`、`Charging` 或 `Sleeping`。
- **已充电时间**：当前充电会话已运行的时长。
- **本次会话用量**：当前会话期间输送到车辆的电量。
- **总用电量**：充电桩整个生命周期输送的电量。将其与[能源仪表盘](/home-assistant/home-energy-management)配合使用，以跟踪电动汽车充电消耗。
- **车辆充电完成时间**：预计充电完成的时间（当车辆报告此值时）。

实时电气测量：

- **充电电流**：当前流向车辆的电流。
- **充电电压**：在充电桩处测得的电压。
- **充电功率**：实时输送到车辆的功率。
- **当前功率**：充电桩的瞬时功率读数。
- **当前容量**：充电桩配置的充电电流。
- **电流限制**：充电桩可输送的硬性最大值。这是您通过 **Charge rate** 数字实体选择的限制。

不同时间窗口的电量总计（默认禁用）：

- **每日用电量**
- **每周用电量**
- **每月用电量**
- **每年用电量**

来自充电桩板载传感器的温度：

- **环境温度**
- **IR 温度**（默认禁用）
- **RTC 温度**（默认禁用）
- **ESP 温度**（默认禁用）

车辆信息（当所连接的车辆通过充电桩报告时）：

- **车辆荷电状态**：汽车报告的电池电量百分比。
- **车辆续航里程**：汽车报告的剩余行驶里程。

功率调节器（Power shaper）传感器，当充电桩根据您家庭其他电气负载限制功率时使用（默认禁用）：

- **Shaper 实时功率**
- **Shaper 可用电流**
- **Shaper 最大功率**

用于故障排除的诊断传感器，默认禁用：

- **服务级别**：充电桩是在 Level 1（120V）、Level 2（240V）还是自动模式下运行。
- **最小电流**和**最大电流**：充电桩支持的电流范围。
- **Wi-Fi 信号**：充电桩 Wi-Fi 连接的信号强度。
- **GFCI 跳闸次数**、**无接地跳闸次数**、**继电器卡死跳闸次数**：安全事件计数器。
- **运行时间**和**可用内存**：关于 Wi-Fi 模块本身的信息。

### 二进制传感器

- **车辆已连接**：当车辆插入充电桩时开启。
- **充电站状态**：当充电站处于活动状态并准备供电时开启，禁用时关闭。
- **功率转移激活**：当充电桩处于太阳能转移（eco）模式并使其输出与可用剩余电力匹配时开启。
- **Shaper 激活**：当功率调节器正在主动限制充电速率以保持在家庭用电限额以下时开启。
- **限制激活**（默认禁用）：当能量、时间或会话限制当前正在执行时开启。
- **以太网已连接**（默认禁用）：当充电桩使用有线以太网连接而非 Wi-Fi 时开启。
- **MQTT 已连接**（默认禁用）：当充电桩具有活动的 MQTT 连接时开启。

### 数字（Number）

- **Charge rate**：设置充电桩可输送的最大电流，单位为安培。最小值和最大值遵循充电桩自行报告的限制，因此您无法设置超出硬件安全范围的值。

### 按钮

- **Restart**：重启充电模块。
- **Restart Wi-Fi**：重启充电桩的 Wi-Fi 模块。当充电桩从网络中掉线但其他方面仍正常供电时使用。

### 开关

- **Current shaper**：启用或禁用功率调节器功能，根据全屋电气负载动态限制充电功率。
- **Manual override**：切换充电桩上的手动覆盖，无论计划任务或自动声明状态如何，都可开始或暂停充电。
- **Solar PV divert**：启用或禁用太阳能转移（eco）模式，动态使充电输出与剩余太阳能发电量匹配。

Home Assistant 仅启用或禁用太阳能转移模式。它不会将来自其他 Home Assistant 集成的太阳能发电或电网进口/出口数据发送到充电桩。要使太阳能转移功能运行，请在 OpenEVSE 固件中配置实时太阳能发电或电网进口/出口数据源。有关设置说明，请参阅 [OpenEVSE 太阳能转移文档](https://github.com/OpenEVSE/openevse_esp32_firmware/blob/master/docs/user/solar-divert.md)。

### 选择（Select）

- **Override state**：设置充电桩上的手动覆盖状态。选项包括 **Auto**（清除覆盖）、**Active**（强制开始充电）和 **Disabled**（强制暂停充电）。此实体需要 OpenEVSE Wi-Fi 固件 4.0.1 或更高版本。

{% include integrations/actions.md %}

## OpenEVSE 自动化示例

### 自动化：汽车插入时通知

每当有车辆连接到充电桩时，此自动化都会发送通知。

{% example %}
automation:
  - alias: "Notify when EV is plugged in"
    triggers:
      - trigger: state
        entity_id: binary_sensor.openevse_vehicle_connected
        from: "off"
        to: "on"
    actions:
      - action: notify.mobile_app_my_phone
        data:
          title: "EV plugged in"
          message: "Your car is now connected to the charger."
{% endexample %}

### 自动化：高峰时段降低充电速率

此自动化在下午 5 点到晚上 9 点之间将充电速率降低到 10A，之后恢复为 32A。请根据您的电价和充电桩的限制调整时间和电流值。

{% example %}
automation:
  - alias: "OpenEVSE peak rate"
    triggers:
      - trigger: time
        at: "17:00:00"
    actions:
      - action: number.set_value
        target:
          entity_id: number.openevse_charge_rate
        data:
          value: 10

  - alias: "OpenEVSE off-peak rate"
    triggers:
      - trigger: time
        at: "21:00:00"
    actions:
      - action: number.set_value
        target:
          entity_id: number.openevse_charge_rate
        data:
          value: 32
{% endexample %}

## 能源仪表盘

将 **Total energy usage** 传感器作为单个设备添加到[能源仪表盘](/home-assistant/home-energy-management)：

1. 转到 {% my energy title="**Settings** > **Dashboards** > **Energy**" %}。
2. 在 **Individual devices** 下，选择 **Add device**。
3. 从您的 OpenEVSE 充电桩中选择 **Total energy usage** 传感器。

仪表盘随后会显示您的汽车相对于家庭其他部分的能耗。

## 数据更新

OpenEVSE 集成使用推送模型。连接后，它会打开一个到充电桩的 WebSocket，一旦值发生变化，充电桩就会发送新数据。这意味着实体状态会在几秒钟内反映充电桩的运行情况，而无需等待轮询间隔。

作为安全保障，该集成还会每五分钟轮询一次充电桩。这可以捕获 WebSocket 连接在没有正常断开的情况下掉线的罕见情况，因此即使推送通道中断，实体也会在下一次 {% term polling poll %} 时刷新。

您无需自行配置任何更新间隔。

## 已知限制

- 该集成为每个配置条目管理一个 OpenEVSE 充电桩。如果您有多个充电桩，请将每个充电桩作为单独的集成实例添加。
- 仅支持带有官方 Wi-Fi 固件的 OpenEVSE 充电桩。仅通过 MQTT 访问的充电桩或第三方固件变体不受支持。
- **Vehicle state of charge** 和 **Vehicle range** 传感器依赖于所连接的车辆通过充电桩报告此信息。许多车辆不会报告，在这种情况下，这些传感器将保持不可用状态。

## 故障排除

### 充电桩未被自动发现

自动发现使用 zeroconf（mDNS），它仅在 Home Assistant 和充电桩位于同一网段时才有效。如果您的充电桩位于不同的 VLAN 或子网中，请手动添加：

1. 转到 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 选择 **Add integration** 并搜索 **OpenEVSE**。
3. 输入充电桩的 IP 地址或主机名。

### 设置失败，提示 "Failed to connect"

此消息表示 Home Assistant 无法访问您输入的地址处的充电桩。要解决此问题：

1. 在与 Home Assistant 同一网络的浏览器中打开充电桩的 Web 界面。如果页面无法加载，问题出在您的网络与充电桩之间，而不是 Home Assistant。
2. 检查您输入的地址。使用与加载 Web 界面相同的值（IP 地址或 `*.local` 主机名）。
3. 确保充电桩的 Wi-Fi 信号足够强。将充电桩移近接入点，或者如果您的硬件有以太网端口，则使用以太网端口。
4. 确认网络中没有防火墙阻止 Home Assistant 与充电桩之间的流量。

### 设置失败，提示 "Invalid authentication"

充电桩已启用身份验证，而您输入的用户名或密码不正确。请重新输入您用于登录 OpenEVSE Web 界面的凭据。如果忘记了凭据，请从充电桩的 Web 界面重置。

### Home Assistant 要求您重新进行身份验证

如果您更改了充电桩上的用户名或密码，Home Assistant 会检测到身份验证失败并启动重新身份验证流程。在集成的通知上选择 **Reconfigure** 并输入新凭据。集成将重新连接，而不会丢失任何现有实体或自动化。

### 实体显示 "Unavailable"

如果大多数实体同时变为不可用，说明集成已与充电桩失去联系。请检查以下内容：

1. 充电桩有电源且其状态 LED 亮起。
2. 充电桩的 Web 界面仍可在浏览器中加载。
3. 充电桩没有从路由器获取新的 IP 地址。使用静态 IP 或 DHCP 保留来避免此问题。

充电桩恢复可访问后，实体将在下一条 WebSocket 消息或 {% term polling %} 周期时自动恢复。

### 某个特定传感器始终 "Unavailable" 或显示 0

某些传感器仅在充电桩具有相应硬件或所连接的车辆提供数据时才报告值：

- 温度传感器（**IR 温度**、**RTC 温度**、**环境温度**）需要安装相应的可选温度探头。
- **Vehicle state of charge**、**Vehicle range** 和 **Vehicle charge completion** 需要车辆通过充电桩的集成提供此数据。
- 功率调节器传感器仅在充电桩配置中启用了 OpenEVSE 功率调节器功能时才有意义。

如果您不需要某个传感器，可以将其保持禁用状态。

### 充电电流无法设置为超过某个值

**Charge rate** 数字实体受充电桩报告的最小和最大电流限制。这些值在充电桩的配置中设置，反映了您的硬件和电气安装的额定值。要提高最大值，请在 OpenEVSE Web 界面中更新配置，并且仅在确认您的布线和断路器支持更高电流之后进行。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
