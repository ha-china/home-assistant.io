---
description: 介绍如何将基于 Fumis 的颗粒燃料炉与 Home Assistant 集成的说明。
ha_release: 2026.5
ha_domain: fumis
---

**Fumis** {% term integration %} 通过 Fumis 在线服务将您的颗粒燃料炉连接到 Home Assistant。Fumis 由斯洛文尼亚的 [ATech Electronics](https://www.atech.si/) 制造，是许多不同制造商的颗粒燃料炉中所使用的燃烧控制器。Fumis WiRCU Wi-Fi 模块将您的炉子连接到互联网，使您可以从任何地方监控和控制炉子。

通过此集成，您可以随时关注室温、设置舒适的目标温度，并直接从 Home Assistant 仪表盘打开或关闭炉子。想象一下，在寒冷的冬夜回到家，客厅温暖舒适，颗粒燃料炉已经以恰到好处的温度运行。或者在寒冷的清晨醒来，家里已经为您预热好了。

通过将炉子纳入您的自动化中，您可以创建符合日常作息的个性化供暖计划。智能供暖只在您真正需要温暖时才燃烧，帮助您减少颗粒燃料消耗，既节省燃料费用，又更加环保。或者，您也可以安心地知道，当所有人都上床睡觉或离家后，炉子会自动关闭。

## 支持的设备

任何配备 Fumis WiRCU Wi-Fi 模块的颗粒燃料炉、颗粒燃料锅炉或木柴与颗粒燃料混合炉，预计都可以与此集成配合使用。该集成设计用于以下品牌和型号：

- [Austroflamm](https://www.austroflamm.com/en)
  - [Clou Duo](https://www.austroflamm.com/en/our-stoves/hybrid-stoves/clou-duo-170)（木柴与颗粒燃料混合炉）
  - [MO DUO](https://www.austroflamm.com/en/our-stoves/hybrid-stoves/mo-duo-pellet-67666)（木柴与颗粒燃料混合炉）
  - Polly 2.0（颗粒燃料炉）
- [EcoSpar](https://ecospar.com.mk/)
  - [Auriga](https://ecospar.com.mk/product/aurega/)（颗粒燃料锅炉）
  - Solara（颗粒燃料炉）
  - Tukana（颗粒燃料炉）
  - Karina（颗粒燃料炉）
  - Nova（颗粒燃料锅炉）
- [HAAS+SOHN](https://www.haassohn.com/)
- [Heta](https://hetaheating.com/)
  - Scan-Line Green 200（颗粒燃料炉）

如果您的炉子配有 Fumis WiRCU 模块但未在此列出，它仍然很可能可以使用。您可以通过设备上的标签识别 WiRCU 模块，标签上显示有 MAC 地址和 PIN 码。

## 不支持的设备

使用不带 WiRCU Wi-Fi 模块的 Fumis Alpha 控制器的炉子不受此集成支持。这些炉子通过串行接口连接，不使用 Fumis 在线服务。通常使用这种串行连接的品牌包括 Palazzetti、Jotul、TurboFonte、Godin、Fonte Flamme 和 Invicta。

## 前提条件

要设置此集成，您需要一台配备 Fumis WiRCU Wi-Fi 模块的颗粒燃料炉。

1. 确保 WiRCU 模块已连接到您的家庭 Wi-Fi 网络。如果您尚未设置，请按照模块随附的说明操作。
2. 在 WiRCU 模块的标签上找到 **MAC 地址**和 **PIN 码**。MAC 地址是标识您炉子的唯一字母和数字代码。设置过程中您将需要这两项信息。

{% include integrations/config_flow.md %}

{% configuration_basic %}
MAC address:
    description: "您可以在连接到炉子的 Fumis WiRCU Wi-Fi 模块的标签上找到 MAC 地址。"
PIN code:
    description: "您可以在连接到炉子的 Fumis WiRCU Wi-Fi 模块的标签上找到 PIN 码。"
{% endconfiguration_basic %}

此集成支持多台炉子。如果您有多台配备 Fumis WiRCU 模块的炉子，可以为每台炉子分别设置一次集成。

## 支持的功能

### 实体

**Fumis** 集成为您的颗粒燃料炉提供一个气候实体，以及二进制传感器、按钮、传感器和开关实体。

#### 气候

气候实体让您可以监控和控制炉子的供暖。它提供以下功能：

- **当前温度**：由炉子内置传感器测量的室温。
- **目标温度**：以 0.5°C 为步长，在 10°C 到 35°C 之间设置所需的室温。
- **HVAC 模式**：打开（供暖）或关闭炉子。
- **供暖状态**：显示炉子当前所处的阶段：
  - **关闭**：炉子已关闭或供暖周期已结束。
  - **预热**：炉子正在启动。这包括点火阶段，即炉子点燃颗粒燃料并使燃烧室升温。
  - **供暖中**：炉子正在积极燃烧颗粒燃料并为房间供暖。
  - **待机**：炉子在供暖周期后处于冷却阶段。

#### 传感器

此集成提供的传感器可让您了解炉子的运行状况和健康状态。可用的传感器取决于您的炉子型号及其功能。

- **温度**：由炉子测量的当前室温。
- **炉子状态**：炉子当前工作状态的简化视图（关闭、升温、点火、燃烧、节能或冷却）。
- **详细炉子状态**：炉子精确的运行阶段，对自动化很有用。
- **警报**：炉子上当前激活的警报。没有警告时显示"No alert"。请参阅下方的[警报代码](#alert-codes)。
- **错误**：炉子上当前激活的错误。一切正常时显示"No error"。请参阅下方的[错误代码](#error-codes)。
- **燃料余量**：颗粒燃料料斗中剩余的燃料量，以百分比显示。
- **功率输出**：炉子当前的热输出，单位为千瓦。
- **燃烧室**：燃烧室内的温度。
- **WiRCU 模块**：Wi-Fi 模块本身的温度。
- **Wi-Fi 信号强度**：炉子模块的 Wi-Fi 连接强度。
- **运行时间**：炉子上次开机的时间。
- **燃烧时间**：炉子实际燃烧的总时间。
- **燃料消耗**：炉子已使用的燃料总量。
- **点火器启动次数**：点火器被激活的次数。
- **过热次数**：记录的过热事件数量。
- **点火失败次数**：点火尝试失败的次数。
- **距保养时间**：距下次计划维护剩余的小时数。

还有一些额外的传感器可用，但[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)，因为它们主要用于故障排除：风扇转速、Wi-Fi RSSI 和燃烧室压力。如有需要，您可以在实体设置中启用它们。

#### 二进制传感器

- **门**：显示燃烧室门是打开还是关闭。此传感器仅在带有门传感器的炉子上可用（例如 Austroflamm Clou Duo）。

#### 按钮

- **同步时钟**：Fumis WiRCU 模块不会从互联网同步其内部时钟。随着时间的推移，时钟可能会产生偏差，并且不会自动调整夏令时变化。此按钮将 Home Assistant 的当前时间发送到炉子的控制器，保持其时钟准确。这对于使用内置每周定时计划的炉子尤其有用。您可以通过定期按下此按钮来实现自动化，例如在夏令时调整之后。

#### 开关

- **节能模式**：打开或关闭节能模式。当节能模式激活且室温超过目标温度时，炉子会自动关闭，并在室温再次降至目标温度以下时重新启动。此开关仅在支持节能模式的炉子上可用。
- **定时器**：启用或禁用每周定时计划。启用后，炉子将按照编程的计划在一周内的设定时间自动开关。
#### 数字

- **功率级别**：将炉子的供暖功率从 1 级（最低）设置到 5 级（最高）。更高的功率级别意味着更多颗粒燃料被送入燃烧室，产生更多热量。更改功率级别后，以千瓦为单位的实际热输出会逐渐调整。
- **风扇转速**：将风扇转速从 0 调整到 5。这控制通过炉子的气流，通常无需更改。此实体默认禁用，仅在带有可控制风扇的炉子上可用。

### 警报代码

警报传感器显示炉子上当前激活的警报。警报的严重程度低于错误，通常表示有需要您注意的事项。可识别以下警报代码：

- **燃料余量低**（A001）：颗粒燃料箱余量不足。该补充燃料了。
- **需要保养**（A002）：您的炉子需要进行定期维护。
- **烟气温度警告**（A003）：烟气温度升高。请考虑清洁烟囱或热交换器。
- **电池电量低**（A004）：控制器电池电量低。请联系您的维修技术人员进行更换。
- **转速传感器故障**（A005）：转速传感器工作不正常。请联系您的维修技术人员。
- **门未关闭**（A006）：燃烧室门处于打开状态。请关闭门。
- **气流传感器故障**（A007）：气流传感器发生故障。炉子正以受限模式运行。

### 错误代码

错误传感器显示炉子上当前激活的错误。发生错误时，传感器状态会变为描述性名称，原始设备错误代码可作为传感器上的 `code` 属性获取。可识别以下错误代码：

- **点火失败**（E101）：点火失败、水温过高或回火保护被触发。
- **烟囱或燃烧锅脏污**（E102）：烟囱或燃烧锅需要清洁，或在检测到火焰之前炉子被手动停止。
- **传感器 T02 故障**（E105）：温度传感器 T02 发生故障或已断开连接。
- **传感器 T03/T05 故障**（E106）：温度传感器 T03 或 T05 发生故障或已断开连接。
- **传感器 T04 故障**（E107）：温度传感器 T04 发生故障或已断开连接。
- **安全开关跳闸**（E108）：安全恒温器（STB）已跳闸。请重置并重新启动炉子。
- **压力传感器关闭**（E109）：压力传感器已关闭。请重置并重新启动炉子。
- **传感器 T01/T02 故障**（E110）：温度传感器 T01 或 T02 发生故障或已断开连接。
- **传感器 T01/T03 故障**（E111）：温度传感器 T01 或 T03 发生故障或已断开连接。
- **烟气温度过高**（E113）：烟气温度过高。请清洁烟囱或热交换器。
- **燃料点火超时**（E114）：燃料未及时点燃。燃烧锅可能是空的，或者颗粒燃料箱需要补充。
- **一般错误**（E115）：发生了一般错误。请联系您的维修技术人员。

{% include integrations/triggers.md %}

## 示例

您的颗粒燃料炉可以使用 Home Assistant 提供的所有功能。以下是一些帮助您入门的自动化示例。您还可以将炉子与在场检测结合，只在有人在家时供暖；与天气预报配对，为寒冷的夜晚做好准备；或者使用语音命令在沙发上调节温度。

### 早晨预热您的家

没有人喜欢从床上起来走进冰冷的房子。通过此自动化，您的炉子会在闹钟响起之前开始为客厅预热，这样当您开始新的一天时，家里已经很温暖舒适了。

```yaml
- alias: "Warm up the living room in the morning"
  triggers:
    - trigger: time
      at: "06:30:00"
  actions:
    - action: climate.set_temperature
      target:
        entity_id: climate.pellet_stove
      data:
        temperature: 22
        hvac_mode: heat
```

### 睡觉时关闭炉子

让炉子每晚自动关闭，既节省能源又让您安心。再也不用担心睡前是否忘记关炉子了。

```yaml
- alias: "Turn off the stove at bedtime"
  triggers:
    - trigger: time
      at: "22:00:00"
  actions:
    - action: climate.turn_off
      target:
        entity_id: climate.pellet_stove
```

### 所有人离开时关闭炉子

为什么要给空房子供暖？此自动化会在最后一个人离开家时关闭您的炉子，在您外出期间节省颗粒燃料和能源。

```yaml
- alias: "Turn off the stove when nobody is home"
  triggers:
    - trigger: numeric_state
      entity_id: zone.home
      below: 1
  actions:
    - action: climate.turn_off
      target:
        entity_id: climate.pellet_stove
```

### 燃料不足时收到通知

再也不会意外耗尽颗粒燃料。当燃料余量降至 20% 以下时，此自动化会向您发送通知，让您有充足的时间补充料斗。

```yaml
- alias: "Notify when pellet fuel is running low"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.pellet_stove_fuel_level
      below: 20
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Pellet stove"
        message: "Fuel level is running low. Time to refill the hopper."
```

## 数据更新

**Fumis** 集成每 30 秒从 Fumis 在线服务{% term polling polls %}一次数据。这与 WiRCU 模块发送更新的频率相匹配，因此更频繁地轮询不会提供更新的数据。

当您更改设置（例如调整目标温度或打开炉子）时，命令会发送到 Fumis 在线服务。然后，在线服务会在下一个更新周期将命令转发到您的炉子。

## 已知限制

- 此集成通过 Fumis 在线服务与您的炉子通信。您的 Home Assistant 实例和炉子的 WiRCU 模块都需要有效的互联网连接。如果任何一方失去连接，集成将无法与您的炉子通信。
- 向炉子发送命令（例如更改目标温度或打开炉子）后，更改可能需要几分钟才能生效。命令从 Home Assistant 传输到 Fumis 在线服务，然后在下一个更新周期传输到您的炉子。

## 故障排除

### 无法设置炉子

#### 症状："Invalid authentication"

尝试设置集成时，表单显示错误消息"Invalid authentication"。

##### 描述

您输入的 MAC 地址或 PIN 码与 Fumis 在线服务中任何已注册的炉子都不匹配。

##### 解决方法

要解决此问题，请尝试以下步骤：

1. 仔细核对 WiRCU 模块标签上的 **MAC 地址**和 **PIN 码**。
2. 确保您输入的 MAC 地址与标签上显示的完全一致，包括所有字母和数字。
3. 确保 PIN 码输入正确。
4. 如果您的炉子是最近安装的，它可能需要一些时间才能在 Fumis 在线服务中注册。请等待几分钟后再试。

#### 症状："Your stove's Fumis WiRCU Wi-Fi module is not connected to the internet"

尝试设置集成时，表单显示此错误消息。

##### 描述

Fumis 在线服务无法连接到您炉子的 WiRCU 模块。该模块可能已断电、未连接到 Wi-Fi，或无法访问互联网。

##### 解决方法

要解决此问题，请尝试以下步骤：

1. 确保您的炉子已通电。
2. 检查 WiRCU 模块是否已正确连接到您的 Wi-Fi 网络。
3. 确认您的 Wi-Fi 网络可以访问互联网。
4. 尝试通过短暂断开并重新连接电源来重启 WiRCU 模块。
5. 如果问题仍然存在，请检查您是否可以通过制造商的移动应用程序访问您的炉子。如果应用程序也无法连接到炉子，则问题出在 WiRCU 模块或您的网络上。

### 更改需要很长时间才能生效

调整目标温度或打开/关闭炉子后，更改似乎没有立即生效。

这是预期行为。命令从 Home Assistant 传输到 Fumis 在线服务，然后在下一个更新周期传输到您的炉子。此过程可能需要几分钟。一旦炉子确认更改，Home Assistant 中显示的状态就会更新。

### 炉子显示为不可用

如果您的炉子实体在 Home Assistant 中显示为不可用，则说明集成无法连接到 Fumis 在线服务，或者您炉子的 WiRCU 模块已离线。

要解决此问题，请尝试以下步骤：

1. 检查您的互联网连接。
2. 确保您的炉子已通电。
3. 确认 WiRCU 模块已连接到您的 Wi-Fi 网络。
4. 检查您是否可以通过制造商的移动应用程序控制您的炉子。如果应用程序也无法连接到炉子，则问题出在 WiRCU 模块或您的网络上，而不是 Home Assistant 集成。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
