---
description: 通过红外发射器控制 LG 电视、LG 家庭影院和 LG 分体式空调的集成，并可通过红外接收器接收来自 LG 遥控器的命令。
ha_release: 2026.4
ha_domain: lg_infrared
---

**LG Infrared** {% term integration %} 集成让您可以使用 Home Assistant 中已配置的任意红外发射器来控制 LG 电视、LG 家庭影院（如蓝光或 DVD 接收机）或兼容的 LG 分体式空调。如果您还配置了红外接收器，它还可以接收来自 LG 遥控器的命令，让您可以使用遥控器在 Home Assistant 中触发自动化。

由于该集成通过红外通信，它以单向、“发送即忘”的方式工作：命令会发送到设备，但没有反馈通道来确认当前状态。因此该集成使用假定状态。

## 集成的使用方式

设置完成后，您可以像使用遥控器一样从 Home Assistant 控制 LG 电视、家庭影院或空调，并将其纳入您的自动化中。例如，您可以：

- 打开窗户时关闭空调。
- 在您到家之前为房间降温。
- 控制家庭影院系统的音量、电源或播放。
- 使用 LG 电视遥控器上的备用按键（如彩色按键）来控制灯光或运行场景。
- 继续使用空调的物理遥控器。有了红外接收器，气候（climate）实体会跟随您用遥控器所做的更改。

## 支持的设备

该集成支持：

- 可通过标准 LG 红外协议控制的 LG 电视。
- 可通过 Samsung32 红外协议控制的 LG 家庭影院（如蓝光或 DVD 家庭影院系统，例如 BH4030S）。
- 可通过标准 LG 空调红外协议控制的兼容 LG 分体式空调。

## 前提条件

{% include integrations/infrared_controlled.md %}

要发送命令，您需要一个红外发射器。要捕获来自 LG 遥控器的命令，您还需要一个红外接收器。例如，您可以使用一个 ESPHome 设备，将红外 LED 对准您的 LG 设备来发送命令，并使用红外接收模块来捕获来自遥控器的命令。

对于家庭影院或空调，红外发射器是必需的。只有当您至少有一个可用的红外发射器时，**Home theater** 和 **Air conditioner** 选项才会出现。

{% include integrations/config_flow.md %}

第一步会询问您要设置哪种类型的 LG 设备：**TV**、**Home theater** 或 **Air conditioner**。其余选项取决于该选择。要设置多台设备，请为每台设备添加该集成。

{% configuration_basic %}
Infrared emitter:
  description: "用于向 LG 设备发送命令的红外发射器实体。这必须是由硬件集成（如 ESPHome）提供的、且已配置红外发射器的实体。家庭影院或空调必须配置此项。"
Infrared receiver:
  description: "用于接收来自 LG 遥控器命令的红外接收器实体。这必须是由硬件集成（如 ESPHome）提供的、且已配置红外接收器的实体。对于电视，接收到的命令以事件形式提供，可用于自动化。对于空调，它们使气候实体与物理遥控器保持同步。"
Supported modes:
  description: "您的空调支持的运行模式。至少选择 **Cool**、**Heat**、**Dry** 和 **Fan only** 中的一项。请查看您的遥控器或设备手册以了解其支持哪些模式。选择设备不支持的模式不会造成任何问题，您的空调只是不会响应它。此选项仅在设置空调时显示。"
{% endconfiguration_basic %}

对于电视，请至少选择 **Infrared emitter** 或 **Infrared receiver** 中的一项。如果您既想向电视发送命令，又想响应来自遥控器的命令，请两者都选择。对于家庭影院，请选择一个 **Infrared emitter**。

## 重新配置集成

如果您更换了红外发射器、稍后添加了接收器，或者想更改空调的模式，您可以在不删除并重新添加集成的情况下更新设备。

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 找到 **LG Infrared** 集成并选择它。
3. 在要更改的设备旁边，选择三个点 {% icon "mdi:dots-vertical" %} 菜单并选择 **Reconfigure**。
4. 更改选项并选择 **Submit**。

与设置时相同的规则适用：家庭影院或空调需要红外发射器，电视需要至少一个红外发射器或接收器。设备类型无法更改。要在设备类型之间切换，请重新添加该集成。

如果您从电视中移除了红外发射器或接收器，依赖于它的实体将不再提供。例如，媒体播放器和按钮需要发射器，而事件需要接收器。您可以在实体设置中删除这些实体。如果您移除了空调当前所处的模式，其气候实体将显示 **Off**，直到您选择另一个模式。

## 支持的功能

### TV

#### 按钮

配置红外发射器后会创建按钮实体。每个按钮在按下时会向电视发送相应的红外命令。

- **Power on**、**Power off**
- **HDMI 1**、**HDMI 2**、**HDMI 3**、**HDMI 4**
- **Input**
- **Up**、**Down**、**Left**、**Right**、**OK**
- **Back**、**Exit**、**Home**、**Menu**
- **Info**、**Guide**
- **0** 到 **9**

#### 事件

配置红外接收器后会创建事件实体。每次接收到 LG 电视遥控器命令时，它都会触发一个事件，因此您可以使用遥控器在 Home Assistant 中触发自动化。

- **Received command**
  - **描述**：当从红外接收器解码出来自 LG 电视遥控器的命令时触发。触发的事件类型与遥控器上按下的按钮相对应。
  - **事件类型**：
    - 导航：`back`、`exit`、`guide`、`home`、`info`、`list`、`menu`、`nav_down`、`nav_left`、`nav_right`、`nav_up`、`ok`、`settings`
    - 输入源和频道：`channel_down`、`channel_up`、`hdmi_1`、`hdmi_2`、`hdmi_3`、`hdmi_4`、`input`
    - 播放：`fast_forward`、`pause`、`play`、`rewind`、`stop`
    - 音量和音频：`mute`、`sap`、`subtitle`、`text`、`volume_down`、`volume_up`
    - 电源：`power`、`power_off`、`power_on`
    - 数字键：`num_0` 到 `num_9`
    - 彩色按钮：`blue`、`green`、`red`、`yellow`
    - 其他 LG 命令：`aspect`、`ez_adjust`、`in_start`
    - `unknown` 表示任何无法识别的 LG 命令
  - **备注**：仅处理使用 LG 红外地址的命令。来自其他遥控器的信号将被忽略。

#### 媒体播放器

配置红外发射器后会创建媒体播放器实体。

- **LG TV**
  - **描述**：代表 LG 电视，并允许您通过红外命令控制它。
  - **支持的功能**：打开、关闭、音量增大、音量减小、静音、频道上调、频道下调、播放、暂停和停止。

### Home theater

#### 按钮

配置红外发射器后会创建按钮实体。每个按钮在按下时会向家庭影院发送相应的红外命令。

- **Power**
- **Home**、**Input**、**Info**、**Disc menu**、**Title/popup**
- **Up**、**Down**、**Left**、**Right**、**OK**
- **Back**、**Clear**
- **0** 到 **9**、**Asterisk**
- **Open/close**、**Optical/TV sound**、**Sound effect**、**Speaker level**
- **Audio track**、**Subtitle**、**Sleep**、**Record**、**Repeat**
- **Rewind**、**Fast forward**
- **Red**、**Green**、**Yellow**、**Blue**

#### 媒体播放器

配置红外发射器后会创建带有 `receiver` 设备类别的媒体播放器实体。

- **LG Home Theater**
  - **描述**：代表 LG 家庭影院接收机，并允许您通过红外命令控制它。
  - **支持的功能**：打开、关闭、音量增大、音量减小、静音、下一曲、上一曲、播放、暂停和停止。

### Air conditioner

您设置的每台 LG 空调设备都会创建一个气候实体。

- **LG AC**
  - **描述**：代表 LG 分体式空调，并允许您通过红外命令控制它。
  - **支持的功能**：打开、关闭、设置 HVAC 模式、设置风扇模式、设置摆风模式和设置水平摆风模式。当 **Cool** 或 **Heat** 是您在设置期间选择的受支持模式之一时，还可以设置目标温度。

#### 支持的模式

气候实体提供您在设置期间选择的模式。打开空调时会恢复其上一次所处的模式，如果尚未开启过，则使用您选择的第一个模式。

- **Cool**：制冷到设定温度。
- **Heat**：制热到设定温度。并非所有 LG 空调型号都支持。
- **Dry**：除湿模式。协议将温度固定在 24 °C。
- **Fan only**：仅风扇循环，不制热或制冷。

#### 风扇速度

- **Auto**：设备自动选择速度。
- **Quiet**：最低噪音水平。
- **Low**：低风扇速度。
- **Medium low**：介于低和中等之间。
- **Medium**：中等风扇速度。
- **Medium high**：介于中等和高之间。
- **High**：高风扇速度。

#### 摆风模式

气候实体有两个独立的摆风控制，一个用于垂直导风板，一个用于水平导风板。您的空调可能并非两者都有。

垂直摆风将气流定位向上或向下：

- **Off**：导风板保持当前位置。
- **Lowest**、**Low**、**Middle low**、**Middle high**、**High**、**Highest**：从最低到最高的固定导风板位置。
- **Swing**：导风板持续上下移动。

水平摆风将气流定位向左或向右：

- **Off**：导风板保持当前位置。
- **Left**、**Middle left**、**Middle**、**Middle right**、**Right**：从左到右的固定导风板位置。
- **Left half**、**Right half**：导风板在范围的左半部分或右半部分摆动。
- **Swing**：导风板持续左右移动。

#### 温度范围

支持的范围：16 °C 到 30 °C，步长 1 °C。

#### 按钮

配置红外发射器后，会为空调创建这些按钮实体。每个按钮发送一条单独的红外命令。协议中没有针对这些功能的单独开和关代码，因此它们是按钮而不是开关。

- **Jet mode**：以最大功率运行设备，实现快速制冷或制热。
- **Eco mode**：降低设备的功耗。某些遥控器将此按钮标记为 Diet。
- **Viraat mode**：运行额外的增强模式，独立于 **Jet mode**。仅 LG 印度型号提供此功能，因此此按钮[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。如果您的遥控器有 Viraat 按钮，请启用它。
- **AI mode**：打开自动 AI 运行模式。

要关闭这些模式之一，请选择任何其他模式，例如 **Cool**。

- **Toggle light**：打开或关闭设备的显示灯。
- **Toggle beep**：打开或关闭设备的确认提示音。
- **Start Wi-Fi pairing**：使设备进入 Wi-Fi 配对模式。
- **Diagnose**：触发设备的自诊断程序。
- **Toggle vertical swing**：在摆动和关闭之间切换垂直导风板。此按钮默认禁用，因为气候实体的摆风模式控制以更多位置提供了相同的功能。仅当您的型号不响应摆风模式控制时才启用它。

#### 选择（Select）

配置红外发射器后，会为每台已配置的空调创建一个 **Energy limit** 选择实体。它将设备的功耗限制在其最大值的一定百分比。

- **Off**：无限制。
- **40%**、**60%**、**80%**：将功耗限制在所选百分比。

#### 开关

配置红外发射器后，会为空调创建这些开关实体。每个开关使用单独的红外代码来打开或关闭该功能。

- **Ion generator**：打开或关闭负离子或等离子空气净化功能。
- **Auto clean**：打开或关闭自清洁干燥循环。

#### 物理遥控器状态跟踪

如果您还有红外接收器实体（来自也能监听的红外发射器），您可以在设置期间选择它。选择后，该集成会解码来自物理 LG 空调遥控器的信号并更新气候实体以保持一致，从而使模式、风扇速度、目标温度和摆风模式保持同步。

## LG Infrared 自动化示例

以下示例展示了如何自动化 LG 电视和 LG 空调。更多想法，请参阅媒体播放器[动作参考](/home-assistant/integrations/media_player/#list-of-actions)和气候平台[动作参考](/home-assistant/integrations/climate/#list-of-actions)。

{% include docs/paste_yaml_tip.md %}

### 自动化：使用电视遥控器上的红色按钮切换灯光

- **触发器**：接收到事件
  - **目标**：LG TV received command（`event.lg_tv_received_command`）
  - **事件类型**：Red
- **动作**：切换灯光
  - **目标**：Living room（`light.living_room`）

{% details "YAML example for toggling the lights with the red button" %}

{% example %}
automation: |
  alias: "Toggle the living room lights with the red button"
  triggers:
    - trigger: event.received
      target:
        entity_id: event.lg_tv_received_command
      options:
        event_type:
          - red
  actions:
    - action: light.toggle
      target:
        entity_id: light.living_room
{% endexample %}

{% enddetails %}

### 自动化：打开窗户时关闭空调

- **触发器**：窗户打开
  - **目标**：Living room window（`binary_sensor.living_room_window`）
- **动作**：设置恒温器 HVAC 模式
  - **目标**：LG AC（`climate.lg_ac`）
  - **HVAC 模式**：Off

{% details "YAML example for turning off the air conditioner when a window opens" %}

{% example %}
automation: |
  alias: "Turn off the air conditioner when the window opens"
  triggers:
    - trigger: window.opened
      target:
        entity_id: binary_sensor.living_room_window
  actions:
    - action: climate.set_hvac_mode
      target:
        entity_id: climate.lg_ac
      data:
        hvac_mode: "off"
{% endexample %}

{% enddetails %}

## 已知限制

- 电视和家庭影院的媒体播放器及按钮实体使用假定状态，这意味着 Home Assistant 无法验证设备的实际状态。对于电视，从物理遥控器接收到的命令仅以事件形式呈现，不会更新实体状态。
- 空调的气候实体也使用假定状态，即使启用了物理遥控器状态跟踪也是如此。接收器报告的是遥控器发送的内容，而不是设备实际正在执行的操作，因此两者仍可能出现偏差，例如有东西遮挡了视线时。
- 打开和关闭家庭影院发送的是相同的红外电源切换命令。电视则使用单独的开机和关机命令。
- 电视和家庭影院的音量控制仅支持步进调节；无法设置绝对音量级别。
- 对于空调，除湿模式的温度由 LG 空调红外协议固定为 24 °C，无法更改。仅送风模式则完全没有目标温度。在这两种模式下更改目标温度会被记住，以便下次切换到制冷或制热时使用，但不会向设备发送任何内容。
- 在空调关闭时更改风扇速度也会被记住而不是发送。它会在下一条打开设备的命令中生效。
- 空调按钮实体各自发送一条单独的命令，没有状态。设备不会报告某项功能当前是开启还是关闭，因此像 **Jet mode** 或 **Eco mode** 这样的功能无法显示为激活状态。
- 每台空调的 **Energy limit** 选择实体也使用假定状态。它发送一条离散的红外代码，但 Home Assistant 无法确认设备是否接收到，因此显示的选项反映的是最后发送的命令。
- 空调开关实体也使用假定状态。每个开关发送一条离散的红外代码，但 Home Assistant 无法确认设备是否接收到，因此显示的状态反映的是最后发送的命令。

## 故障排除

### 电视、家庭影院或空调不响应命令

如果实体在 Home Assistant 中发生了变化，但您的设备没有反应，则红外信号可能没有到达设备。请确保红外发射器对准设备的接收窗口，并且两者之间没有任何东西阻挡。更多步骤，请参阅[设备不响应命令](/home-assistant/connectivity/infrared/#the-device-does-not-respond-to-commands)。

如果您的空调对大多数命令有反应，但对某个模式或按钮没有反应，则您的型号可能不支持该功能。请查看您的遥控器或设备手册。

### 按下电视遥控器按钮时事件实体不触发

事件实体仅对从 LG 电视遥控器接收到的命令触发。来自其他遥控器的信号（包括设置为其他品牌的万能遥控器）将被忽略。

1. 确保电视已选择红外接收器。如果没有，请通过[重新配置集成](#reconfiguring-the-integration)添加一个。
2. 检查按下按钮时红外接收器实体是否更新。如果没有，请参阅[红外接收器无法接收信号](/home-assistant/connectivity/infrared/#an-infrared-receiver-does-not-pick-up-signals)。

### 报告问题

如果您需要报告问题，请启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，然后重新加载集成。重现问题，禁用调试日志，并将自动下载的调试日志附加到您的报告中。

## 移除集成

此集成遵循标准集成移除流程。

{% include integrations/remove_device_service.md %}
