---
description: 有关如何通过 ExLink（RS-232）串口将三星电视集成到 Home Assistant 的说明。
ha_release: 2026.9
ha_domain: samsung_exlink
---

**通过 ExLink 连接的三星电视**{% term integration %}（集成）允许您通过连接三星消费级电视的 RS-232 串口来控制它们，该串口由三星以 **ExLink**（也写作 EX-Link 或 EXT Link）的名称销售。由于 Home Assistant 直接与电视通信，控制是本地且快速的，并且它也适用于缺乏智能功能或网络连接的电视。

通过 ExLink 控制电视比使用电视的网络或红外接口更可靠、响应更迅速。它还允许您控制没有智能功能或网络连接的电视。

此集成仅使用串口控制协议；它不使用电视的网络或 Wi-Fi API。如需网络控制，请改用 [Samsung Smart TV]({% link _integrations/samsungtv.markdown %}) 集成。

## 支持的设备

以下设备已通过此集成进行测试：

- Samsung The Frame（LS03B，2022 年），使用 3.5&nbsp;mm 线缆
- Samsung QN55S84FAFXZC，使用 3.5&nbsp;mm 线缆

一般来说，凡是带有 ExLink 控制端口的三星消费级电视（The Frame、Q 系列、8000 系列及类似型号）均受支持。

三星电视以以下两种方式之一提供 ExLink：

- 原生 3.5&nbsp;mm ExLink 插孔，见于较高端的机型（Q70 及以上）。
- USB 端口配合三星专有的 USB 转 ExLink 加密狗，用于 8000 和 Q60 系列。

## 不支持的设备

- 没有 ExLink 插孔且不支持三星 USB 转 ExLink 加密狗的三星电视。
- 使用 MDC 协议而非 ExLink 的三星商用显示器。

## 前提条件

{% include integrations/serial_connected.md %}

- 在三星电视上，将串口线缆连接到 ExLink 插孔，或使用三星 USB 转 ExLink 加密狗。串口设置为 9600&nbsp;波特率、8 个数据位、无校验位、1 个停止位（8N1）。
- 在使用 USB 转 ExLink 加密狗的电视上，必须在电视的隐藏服务菜单中启用 **EXT Link Support** 和 **USB Serial**。要打开该菜单，请在电视关机状态下，使用红外遥控器依次按下 **Mute → 1 → 8 → 2 → Power**。这些设置的具体位置因型号而异，请查阅您电视的文档。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Port:
    description: "电视所连接的串口。从 Home Assistant 发现的端口列表中选择，其中包括您的串口代理共享的端口。对于其他系统上的端口，请选择 **Enter manually** 并输入其 URL，例如 `socket://192.168.1.10:4001`。"
TV generation:
    description: "可选。选择您电视的代数，以便 Home Assistant 能将当前活动输入转换回命名源（例如 `HDMI 1`）。三星对每一代电视对此回读值的编码方式不同。如果您的型号未列出，请留空；您仍然可以切换源，但当前活动输入将仅根据 Home Assistant 发送的命令进行跟踪。"
{% endconfiguration_basic %}

## 支持的功能

此集成为电视添加一个媒体播放器{% term entity %}（实体）。

### 媒体播放器

对于受支持的电视，您可以使用 Home Assistant：

- 打开和关闭电视。
- 更改音量，以及增大或减小音量。
- 使电视静音和取消静音。
- 选择输入源。

### 遥控器

此集成还会为电视创建一个遥控器实体。您可以使用它打开或关闭电视，或通过 [**Send remote command**](/home-assistant/actions/remote.send_command/) 动作发送一个或多个遥控器按键命令。请使用 Samsung ExLink 按键名称，例如 `KEY_HOME` 或 `KEY_VOLUP`。完整列表请参阅 [samsung-exlink 库中的按键名称](https://github.com/home-assistant-libs/samsung-exlink/blob/main/src/samsung_exlink/const.py)。某个按键是否有效取决于您的电视型号。

遥控器实体的状态跟随电视报告的电源状态。当串口连接丢失时，它将变为不可用。

 要从用户界面发送按键命令：
 
 1. 前往 {% my tools_actions title="**Settings** > **Tools** > **Actions**" %}。
 2. 选择 **Send remote command**（`remote.send_command`）。
 3. 选择 **Add target** 并选择您电视的遥控器实体。
 4. 在 **Command** 中输入 `KEY_HOME`。
 5. 选择 **Perform action**。
 
 如果您更喜欢 YAML，请使用以下动作并指定您电视的遥控器实体 ID：

```yaml
action: remote.send_command
target:
  entity_id: remote.samsung_tv
data:
  command: KEY_HOME
```

## 数据更新

三星电视不会通过 ExLink 主动报告变化，因此 Home Assistant 每 5 秒{% term polling polls %}（轮询）一次电视的电源状态、音量、静音状态和输入源。

当电视处于待机状态时，它不会响应状态查询。这被视为电视已关闭（而非不可用），并且音量、静音和输入源控件仅在电视开机后才会提供。

只有在设置过程中选择了电视代数，才会从电视回读当前活动输入源。否则，显示的源反映的是 Home Assistant 最后选择的输入，使用电视自带遥控器所做的更改将不会被检测到。

## 自动化示例

此集成的真正威力在于将电视与您家中的其他设备联系起来。

{% include docs/paste_yaml_tip.md %}

### 当所有人离开家时关闭电视

```yaml
automation:
  - alias: "Turn off the living room TV when away"
    triggers:
      - trigger: state
        entity_id: zone.home
        to: "0"
    actions:
      - action: media_player.turn_off
        target:
          entity_id: media_player.samsung_tv
```

### 在开启电影之夜时切换到 HDMI 输入

```yaml
automation:
  - alias: "Movie night switches the TV to HDMI 1"
    triggers:
      - trigger: state
        entity_id: input_boolean.movie_night
        to: "on"
    actions:
      - action: media_player.turn_on
        target:
          entity_id: media_player.samsung_tv
      - action: media_player.select_source
        target:
          entity_id: media_player.samsung_tv
        data:
          source: "HDMI 1"
```

## 已知限制

- 当电视处于待机状态时，它只接受开机命令。音量、静音和输入源控件在电视开机之前是隐藏的。
- 回读当前活动输入源需要在设置过程中选择一个已知的电视代数。否则，显示的输入仅反映 Home Assistant 最后选择的内容。
- 不同代的三星电视对源回读值的编码方式不同。如果您的型号不在已知代数列表中，则无法自动命名当前活动输入。
- 某些电视和固件完全不响应状态查询。在这些设备上，电源状态和其他属性仅根据 Home Assistant 发送的命令进行跟踪。

## 故障排除

### 无法设置设备

#### 症状："Failed to connect"

在尝试设置集成时，表单显示消息 "Failed to connect"。

#### 描述

Home Assistant 无法通过串口与电视通信。

#### 解决方法

要解决此问题，请尝试以下步骤：

1. 在使用 USB 转 ExLink 加密狗的电视上，确保在电视的服务菜单中启用了 **EXT Link Support** 和 **USB Serial**（要打开该菜单，请在电视关机状态下依次按下 **Mute → 1 → 8 → 2 → Power**）。
2. 如果您使用 3.5&nbsp;mm ExLink 插孔，请尝试在电视设置中关闭 **USB Serial**。在某些型号上，启用此设置会禁用 3.5&nbsp;mm 连接。
3. 检查线缆是否已连接到电视的 3.5&nbsp;mm ExLink 插孔（或三星 USB 转 ExLink 加密狗），并且已完全插紧。
4. 确认选择了正确的串口，并且没有其他软件正在使用它。

### 电视变为不可用

如果串口连接丢失，实体会变为不可用，Home Assistant 会自动重新连接。请检查线缆，对于网络串口代理，请检查 Home Assistant 与代理之间的网络连接。

请注意，处于待机状态的电视显示为关闭，而非不可用。只有当串口连接本身断开时，实体才会变为不可用。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
