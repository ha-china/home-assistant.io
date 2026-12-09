---
description: 在 Home Assistant 中使用 Lutron Caseta 设备的说明。
featured: true
ha_release: 0.41
ha_domain: lutron_caseta
---

[Lutron](https://www.lutron.com/) 是一家美国的照明控制公司。他们拥有多条家居自动化产品线，用于管理灯光开关、调光器、占用传感器和 HVAC 控制。Home Assistant 中的 `lutron_caseta` 集成负责与 Lutron Caseta Smart Bridge 通信，以支持 [Caseta](https://www.casetawireless.com/) 产品线中的调光器、开关、窗帘和传感器。它还可以与 Lutron Radio RA2 Main Repeater 通信，以支持 [RA2 Select](https://www.lutron.com/controls/systems/ra2select) 产品线中的调光器、开关、窗帘和传感器。

此集成支持 [Caséta](https://www.casetawireless.com/)、[RA2 Select](https://www.lutron.com/controls/systems/ra2select)、[RadioRA 3](https://radiora3.lutron.com/)、[Homeworks QSX](https://residential.lutron.com/homeworks) **（不支持 QS）** 以及 [Athena](https://www.lutron.com/athena) 产品线。

支持的网桥（Bridge）：

- Lutron Caséta Smart Hub (L-BDG2-WH)
- Lutron Caséta Smart Bridge PRO (L-BDGPRO2-WH)
- RA2 Select Main Repeaters (RR-SEL-REP2-BL)
- QSX Processor (HQP7)
- RadioRA 3 All-in-One Processor (RR-PROC3)
- Athena Processor (REP-QP-2L)

对于 RadioRA 2 和 HomeWorks QS 产品线，请参阅 [Lutron 集成](/home-assistant/integrations/lutron/)。

目前支持的设备包括：

- 墙面和插电式调光器，作为[灯](#light)
- 墙面开关，作为[开关](#switch)
- 场景，作为[场景](#scene)
- Lutron 窗帘，作为[窗帘](#cover)
- Lutron 智能[风扇](#fan)速度控制
- Lutron 占用/空闲[传感器](#sensor)
- Pico 遥控器和键盘按钮，作为[事件](#event)
- Pico 遥控器，作为[设备触发器](/home-assistant/integrations/device_automation/)
- 窗帘遥控器，作为[设备触发器](/home-assistant/integrations/device_automation/)

配置完成后，Lutron Caséta 集成会自动发现在 Lutron Smart Bridge 中设置的当前受支持设备。在 Lutron 移动应用中分配的名称将用于构成 Home Assistant 中使用的 `entity_id`。例如，在名为 'Bedroom' 的房间中名为 'Lamp' 的调光器，在 Home Assistant 中将变为 `light.bedroom_lamp`。

{% include integrations/config_flow.md %}

## 手动配置网桥

要在您的安装中使用 Lutron Caséta 设备，您必须先登录您的 Lutron 账户并生成一个证书，使 Home Assistant 能够连接到您的网桥。这可以通过遵循[此处的步骤](https://github.com/gurumitts/pylutron-caseta/tree/master#getting-started)来完成，运行后会生成三个文件：caseta.key、caseta.crt、caseta-bridge.crt。

如果您已经拥有 `caseta.key`、`caseta.crt`、`caseta-bridge.crt`，并且无法物理接触网桥来按下按钮，则可以利用这些现有文件完成配对。

获得这三个必需的文件后，请将它们放入您的配置目录，并在 {% term "`configuration.yaml`" %} 中添加以下内容：

```yaml
# Example configuration.yaml entry
lutron_caseta:
  - host: IP_ADDRESS
    keyfile: caseta.key
    certfile: caseta.crt
    ca_certs: caseta-bridge.crt
```

{% note %}
请注意，可以通过使用多个配置块来指定多个网桥，但每个网桥都需要生成并指定各自的 `keyfile`、`certfile` 和 `ca_certs`。
{% endnote %}

{% configuration %}
  host:
    required: true
    description: Lutron Smart Bridge 的 IP 地址。
    type: string
  keyfile:
    required: true
    description: Home Assistant 用于向网桥进行身份验证的私钥。
    type: string
  certfile:
    required: true
    description: Home Assistant 用于向网桥进行身份验证的证书链。
    type: string
  ca_certs:
    required: true
    description: Home Assistant 连接网桥时所期望的证书颁发机构列表（通常只有一个）。
    type: string
{% endconfiguration %}

{% tip %}
建议为您的 Lutron Smart Bridge 分配一个静态 IP 地址。这可以确保其 IP 地址不会改变，因此即使它重启后获得了不同的 IP 地址，您也无需更改 `host`。
<br>
在路由器上使用 DHCP 保留来保留该地址；对于 Smart Bridge 的 PRO 型号，可以在移动应用的“高级/集成”菜单中的“网络设置”下设置 IP 地址。
{% endtip %}

要让 Lutron Caséta 卷帘、蜂窝帘、木质百叶窗、灯、场景和开关在 Home Assistant 中正常工作，请先按照上述通用 Lutron Caséta 集成的说明进行操作。

## 窗帘（Cover）

设置完成后，窗帘将使用基于 Lutron 移动应用中所用名称的 `entity_id` 出现在 Home Assistant 中。例如，名为 'Living Room Window' 的窗帘将在 Home Assistant 中显示为 `cover.living_room_window`。

有关在 Home Assistant 中使用窗帘的更多信息，请参阅[窗帘集成](/home-assistant/integrations/cover/)。

可用动作：`cover.open_cover`、`cover.close_cover`、`cover.stop_cover` 和 `cover.set_cover_position`。窗帘的 `position` 范围从 `0`（完全关闭）到 `100`（完全打开）。

仅支持倾斜调节的木质百叶窗的可用动作：`cover.open_cover_tilt`、`cover.close_cover_tilt`、`cover.set_cover_tilt_position` 和 `cover.toggle_cover_tilt`。倾斜位置为 `0` 或 `100` 表示完全关闭，`50` 表示完全打开。`cover.toggle_cover_tilt` 会从两个关闭位置打开百叶叶片。`cover.close_cover_tilt` 会将百叶叶片移动到 `0`。

## 灯（Light）

设置完成后，包括墙面和插电式调光器在内的可调光灯将使用基于 Lutron 移动应用中所用名称的 `entity_id` 出现在 Home Assistant 中。例如，名为 'Bedroom Lamp' 的灯将在 Home Assistant 中显示为 `light.bedroom_lamp`。

对于不可调光的灯或开关负载，请参阅本页的开关部分。

有关在 Home Assistant 中使用灯的更多信息，请参阅[灯集成](/home-assistant/integrations/light/)。

## 场景（Scene）

Lutron Caséta 场景平台允许您控制在 Lutron 移动应用中创建的 Smart Bridge 场景。

设置完成后，场景将使用基于 Lutron 移动应用中所用名称的 `entity_id` 出现在 Home Assistant 中。例如，名为 'Entertain' 的场景将在 Home Assistant 中显示为 `scene.entertain`。

有关在 Home Assistant 中使用场景的更多信息，请参阅[场景集成](/home-assistant/integrations/scene/)。

RA3、QSX 和 Athena 型号不直接支持场景，但可以使用按钮平台（见下文）来激活这些系统中的场景。

## 开关（Switch）

设置完成后，开关将使用基于 Lutron 移动应用中所用名称的 `entity_id` 出现在 Home Assistant 中。例如，名为 'Master Bathroom Vanity' 的灯开关将在 Home Assistant 中显示为 `switch.master_bathroom_vanity`。

对于包括墙面和插电式调光器在内的可调光灯，请参阅本页的灯部分。

有关在 Home Assistant 中使用开关的更多信息，请参阅[开关集成](/home-assistant/integrations/switch/)。

## 风扇（Fan）

设置完成后，风扇将使用基于 Lutron 移动应用中所用名称的 `entity_id` 出现在 Home Assistant 中。例如，名为 'Master Bedroom Ceiling Fan' 的灯开关将在 Home Assistant 中显示为 `fan.master_bedroom_ceiling_fan`。

有关在 Home Assistant 中使用风扇的更多信息，请参阅[风扇集成](/home-assistant/integrations/fan/)。

对于受支持的网桥，将在智能网桥下创建一个名为 Smart Away 的开关实体。此开关用于开启/关闭 Smart Away 功能。

## 传感器（Sensor）

占用传感器可以添加到 Lutron Caséta 系统中，以便在区域变为空闲以及（可选）被占用时触发事件。但是，Lutron 系统仅在*占用组*中报告占用和空闲状态——即由一个或多个传感器组成的组。

占用组将使用基于该组第一个传感器所在区域名称的 `entity_id` 出现在 Home Assistant 中。例如，主浴室中的一个或多个传感器将在 Home Assistant 中显示为 `binary_sensor.master_bathroom_occupancy`。

如果组中的任何传感器当前处于“占用”状态，则该占用组被视为已占用。具体来说，这意味着检测到运动的时间比该传感器特定的超时设置更近。只有当占用组中的所有传感器都报告为空闲时，占用组本身才会报告为空闲。

Lutron Caséta 占用传感器支持 4 种不同的超时设置和 3 种不同的灵敏度级别，但这些只能在设备本身上进行控制，无法从 Home Assistant 甚至 Caséta 移动应用中设置。

由于 Lutron Caséta 设备会自动向 Home Assistant 报告状态（而不是依赖轮询），因此占用状态的更新几乎是即时发生的。

有关在 Home Assistant 中使用二进制传感器（binary sensor）的更多信息，请参阅[二进制传感器集成](/home-assistant/integrations/binary_sensor/)

## 按钮（Button）

系统中的每个键盘按钮和 Pico 遥控器按钮都会创建一个按钮实体。
Radio RA3、HomeWorks QSX 和 Athena 系统可以使用这些按钮实体来激活 Lutron 系统中定义的场景。

这些按钮实体让 Home Assistant 能够按下 Lutron 按钮。当有人按下物理按钮时它们不会发生变化，因此无法用于通过按钮按下触发自动化。为此请使用下方的事件实体。

有关在 Home Assistant 中使用按钮的更多信息，请参阅[按钮集成](/home-assistant/integrations/button/)。

## 事件（Event）

系统中的每个键盘按钮和 Pico 遥控器按钮都会创建一个事件实体。当有人按下物理按钮时它会触发，因此您可以使用它来触发自动化，例如使用 **Event received** 触发器。

事件类型取决于设备：

- **Pico 遥控器**：按钮按下时为 `press_start`，释放时为 `press_end`。
- **键盘**（Palladiom、SeeTouch、Sunnata 等）：按钮按下时为 `press_start`。键盘无法可靠地报告按钮何时被释放，因此没有 `press_end` 事件。

多次点按和长按操作不作为事件类型提供。对于这些操作，请使用下一节中描述的设备触发器。

有关在 Home Assistant 中使用事件的更多信息，请参阅[事件集成](/home-assistant/integrations/event/)。

## 键盘和遥控器

Pico 遥控器、窗帘遥控器和键盘（Palladiom、SeeTouch、Sunnata、HomeOwner 等）上的每个按钮都有可用的设备触发器。自动化可以在以下操作上触发：

- `press`：按钮被按下。所有硬件均支持。
- `release`：按钮被释放。所有硬件均支持。
- `multi_tap`：按钮被快速连续点按多次。所有硬件均支持。
- `long_press`：按钮被长时间按住。仅支持 HomeWorks QSX 和 Athena 处理器。

这些在自动化编辑器中作为设备触发器公开，并且还会以以下格式触发 `lutron_caseta_button_event` 事件：

{% raw %}

```json
{
    "serial": 28786608,
    "type": "FourGroupRemote",
    "button_number": 4,
    "device_name": "Shade Remote",
    "area_name": "Upstairs Hall",
    "action": "press"
}
```

{% endraw %}

{% note %}
`long_press` 操作依赖于 Lutron LEAP 协议发送的原生 `LongHold` 事件。目前仅确认在 _HomeWorks QSX_ 处理器（例如 HQP7）和 _Athena_ 处理器（例如 REP-QP-2L）上有效。Caséta 和 RadioRA 3 网桥不会发出此事件，因此对于这些系统，`long_press` 触发器不会出现在自动化编辑器中。
{% endnote %}
