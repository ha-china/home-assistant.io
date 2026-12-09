---
description: 有关如何在 Home Assistant 中本地设置 Insteon 调制解调器（PLM 或 Hub）的说明。
ha_release: 0.39
ha_domain: insteon
---

{% important %}
Insteon 应用程序（Director 或 Insteon for Hub）是一项付费服务，使用 Insteon 云来控制 Insteon Hub。Home Assistant 不需要使用 Insteon 应用程序，但如果需要，也可以与该应用程序协同运行。
{% endimportant %}

此{% term integration %}为将您的 Insteon 网络与 Home Assistant 集成提供支持。它已经过所有 USB 和串口 PowerLinc 调制解调器（PLM）的测试，包括 [2413U]、[2448A7]、[2413S] 和 [2412S] 型号。它也经过测试，可与 [2242] 和 [2245] Hub 配合使用。

_如果您已将设备恢复出厂设置，请参阅[恢复出厂设置后的 Hub](#recovering-after-factory-resetting-the-hub) 中的说明以了解后续操作。_

## 前提条件

- **PLM（2413U、2412U 或串口 2413S/2412S）**：调制解调器必须插入 Home Assistant 主机。请记下串口路径（例如 Linux 上的 `/dev/ttyUSB0`；请查看 {% my hardware title="Settings > System > Hardware" %} > **系统硬件**）。
- **Hub 版本 1（2242，2014 年之前）或 Hub 版本 2（2245）**：Hub 必须在您的网络中可访问。请在路由器上为其保留一个固定 IP 地址。Hub 版本 1 使用端口 9761；Hub 版本 2 使用端口 25105。
- **Hub 版本 2 凭据**：用户名和密码印在 Hub 底部的标签上。
- Insteon 设备必须先与调制解调器配对，才能显示在 Home Assistant 中，可以通过之前的控制器设置完成，也可以在设置完成后使用 Insteon 面板中的**添加设备**功能进行配对。

{% include integrations/config_flow.md %}

<p class='img'>
<img src='/home-assistant/images/integrations/insteon/insteon-products.jpg' alt='Overview of supported Insteon modems & hubs'>
支持的 Insteon 调制解调器和 Hub 概览
</p>

[2413U]: https://www.insteon.com/powerlinc-modem-usb
[2413S]: https://www.insteon.com/support-knowledgebase/get-started-2413s
[2412S]: https://www.insteon.com/powerlinc-modem-serial
[2448A7]: https://www.insteon.com/support-knowledgebase/2014/12/10/usb-wireless-adapter-quick-start-guide
[2245]: https://www.insteon.com/insteon-hub/
[2242]: https://www.insteon.com/support-knowledgebase/2014/9/26/insteon-hub-owners-manual

## 自动发现

自动发现首次运行时，**任何已与调制解调器配对的设备**都会被识别。此过程每个设备可能需要长达 60 秒。后续启动将使用缓存的设备信息，速度会快得多。如果某个设备在自动发现过程中未被识别，请触发该设备——例如按一下按钮——以强制该设备向调制解调器发送消息。之后该设备就会被发现。您可能需要触发该设备几次。如果设备仍未被识别，请按照[Insteon 配置面板](#insteon-configuration-panel)中的配对说明将设备重新与调制解调器配对。

## Insteon 配置面板

<p class='img'>
<img src='/home-assistant/images/integrations/insteon/insteon-panel.png' alt='Insteon configuration panel'>
Insteon 配置面板允许对 Insteon 设备和 Insteon 场景进行针对特定产品的配置。
</p>

要打开 Insteon 配置面板：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 选择 **Insteon** {% term integration %}。然后选择**配置**以打开 Insteon 配置面板。

Insteon 配置面板中提供以下功能：

### 添加设备

要让任意两个 Insteon 设备相互通信，它们必须先配对。有关设备配对的概述，请阅读 Insteon 网站上关于[理解配对]的页面。要添加 Insteon 设备：

1. 打开 [Insteon 配置面板](#insteon-configuration-panel)。
2. 按屏幕右下角的**添加设备**按钮。
3. 使用以下选项填写**添加设备**对话框：

- **设备地址**：输入设备的 Insteon 地址，例如 `1A.2B.3C`，以远程配对特定设备。并非所有设备都支持远程配对。如果设备不支持远程配对，请按设备上的 `Set` 按钮使设备进入配对模式。
- **配对多个设备**：要在一次会话中添加多个设备，请勾选**添加多个**复选框。

### 管理 Insteon 场景

可以使用 [Insteon 配置面板](#insteon-configuration-panel)的**场景**选项卡创建、更改或删除 Insteon 场景。要控制 Insteon 场景，请参阅下方的[控制 Insteon 场景](#controlling-insteon-scenes)。

### 设备概览

在 [Insteon 配置面板](#insteon-configuration-panel)的设备列表中选择一个设备，即可打开该设备的**概览**选项卡。

该选项卡按设备本身的布局显示设备的按钮。选择一个按钮可以查看存储在设备上与该按钮相关的链接，分别列在**控制**和**被控制**之下。未与按钮关联的记录归入**其他链接**之下。**All-Link 数据库**选项卡列出所有记录。

所选按钮可能会出现两种警告。每种警告都提供**添加默认链接**操作，可将缺失的链接写入设备和调制解调器：

- **Home Assistant 没有指向此设备的控制链接**：设备未存储指向调制解调器的响应者记录，因此 Home Assistant 无法控制它。
- **使用此按钮时 Home Assistant 不会收到通知**：设备未存储指向调制解调器的此按钮控制器记录，因此调制解调器不会在按钮被使用时收到通知。

对于调制解调器本身，该选项卡列出其保存的 Insteon 场景以及 Home Assistant 可以控制的设备数量。

### 设备属性

Insteon 设备属性（例如 LED 亮度）可以使用 Insteon 配置面板进行管理。要查看设备的可用属性，请在 Insteon 配置面板的设备列表中选择该设备，然后选择**属性**选项卡。每种设备类型都有不同的属性集，并非所有设备都有属性。

- **读取设备属性**：从设备读取属性。
- **更改设备属性**：允许您从属性列表中选择特定属性并编辑属性值。这不会将更改写入设备。
- **写入属性更改**：使用**写入设备**菜单选项将属性更改保存到设备。
- **撤销更改**：在属性更改写入设备之前将其撤销。
- **删除设备**：从 Home Assistant 中删除 Insteon 设备，并移除调制解调器中对该设备的所有引用。可选地，它还可以移除其他 Insteon 设备中对该设备的所有引用。

### 设备 All-Link 数据库

Insteon All-Link 数据库（ALDB）包含 Insteon 网络中指向其他设备的链接列表。All-Link 数据库可以使用 Insteon 配置面板进行管理。要查看设备的 All-Link 数据库，请在 Insteon 配置面板的设备列表中选择该设备，然后选择 **All-Link 数据库**选项卡。

- **读取 All-Link 数据库**：使用**从设备加载**菜单选项从设备读取当前 ALDB 记录。
- **添加记录**：使用**创建 ALDB 记录**菜单选项向 All-Link 数据库添加记录。这不会写入设备。
- **修改记录**：要修改现有记录，请选择该记录并使用对话框根据需要更改记录。这不会写入设备。
- **添加默认链接**：ALDB 中需要存在一组默认记录，设备才能与调制解调器正确通信。使用**添加默认链接**菜单选项将这些链接添加到设备。这**会**写入设备。
- **将更改写入设备**：将添加或更改的记录写入设备。
- **撤销更改**：在 ALDB 记录更改写入设备之前将其撤销。
- **删除设备**：从 Home Assistant 中删除 Insteon 设备，并移除调制解调器中对该设备的所有引用。可选地，它还可以移除其他 Insteon 设备中对该设备的所有引用。

{% tip %}
如果您选择使用 Insteon 应用程序，建议使用该应用程序添加设备和场景。Home Assistant 也会看到这些设备和场景。但在 Home Assistant 中添加的设备和场景不会出现在 Insteon 应用程序中。
{% endtip %}

{% warning %}
编辑设备的 All-Link 数据库可能导致设备失去响应。如果发生这种情况，只需使用上方<a href="#add-device">添加设备</a>的说明将设备重新与调制解调器配对即可。
{% endwarning %}

[understanding linking]: https://www.insteon.com/support-knowledgebase/2015/1/28/understanding-linking

### 实用工具

- **更改调制解调器连接**：重新配置调制解调器连接信息，例如 USB 端口或 Hub IP 地址。
- **配置设备覆盖**：添加或移除设备覆盖。请参阅下方的[设备覆盖](#device-overrides)。
- **删除设备**：使用设备的 Insteon 地址从网络中删除 Insteon 设备。
- **缺失的调制解调器链接**：读取每个设备的链接数据库，列出 Home Assistant 无法控制的设备，以及使用情况未上报给 Home Assistant 的按钮。

## 控制 Insteon 场景

Insteon 场景通过自动化和脚本进行控制。使用 [Scene on](/home-assistant/actions/insteon.scene_on/) 动作打开场景，使用 [Scene off](/home-assistant/actions/insteon.scene_off/) 动作关闭场景。两者都需要 Insteon 组号或场景号。

## 事件和 Mini-Remote

Mini-Remote 设备不会作为 Home Assistant 实体出现，它们会生成事件。以下事件可用：

- **insteon.button_on**
  - **address**：（必需）小写且不带点的 Insteon 设备地址（例如 1a2b3c）
  - **button**：（可选）小写的按钮 ID。对于 4 按钮遥控器，取值为 `a` 到 `d`。对于 8 按钮遥控器，取值为 `a` 到 `h`。对于单按钮遥控器，此字段不使用。
- **insteon.button_off**
  - **address**：（必需）小写且不带点的 Insteon 设备地址（例如 1a2b3c）
  - **button**：（可选）小写的按钮 ID。对于 4 按钮遥控器，取值为 a 到 d。对于 8 按钮遥控器，取值为 `a` 到 `h`。对于单按钮遥控器，此字段不使用。

这使得 mini-remote 可以被配置为自动化的触发器。以下是如何在自动化中使用这些事件的示例：

```yaml
automation:
  # 4 or 8 button remote with button c pressed
  - alias: "Turn a light on"
    triggers:
      - trigger: event
        event_type: insteon.button_on
        event_data:
          address: 1a2b3c
          button: c
    conditions:
      - condition: state
        entity_id: light.some_light
        state: "off"
    actions:
      - action: light.turn_on
        target:
          entity_id: light.some_light

  # single button remote
  - alias: "Turn a light off"
    triggers:
      - trigger: event
        event_type: insteon.button_off
        event_data:
          address: 1a2b3c
    conditions:
      - condition: state
        entity_id: light.some_light
        state: "on"
    actions:
      - action: light.turn_off
        target:
          entity_id: light.some_light
```

{% include integrations/actions.md %}

## 设备覆盖

{% warning %}
设备覆盖不用于向 Insteon 集成添加设备。它们仅用于已正确与 Insteon 调制解调器配对但未出现在 Home Assistant 中的设备。
{% endwarning %}

**设备覆盖**功能有两个主要用途：

- 在自动发现过程中没有响应的设备。这在电池供电的设备中很常见。在使用设备覆盖之前，请先触发该设备几次，它很可能会被 Home Assistant 发现。
- 尚未完全开发的设备。这允许将未知设备映射到与另一设备运行方式类似的设备。

可以使用 [Insteon 配置面板](#insteon-configuration-panel)设置设备覆盖。

## 恢复出厂设置后的 Hub

2022 年 4 月 Insteon 应用程序停止工作时，许多用户尝试将其 Insteon Hub 恢复出厂设置。如果您是其中之一，可以执行以下步骤将其连接到 Home Assistant，并让所有设备重新正常工作。

1. 登录 Home Assistant 并添加 Insteon 集成。如果您使用的是 2245-xxx，请选择 Insteon Hub v2；如果您使用的是 2242-xxx，请选择 Hub V1。

2. 按照屏幕上的说明添加集成。

    - 您需要 Hub 的 IP 地址，应该可以在网络路由器上找到。具体操作请参阅您的路由器的文档。

    - 如果您使用的是 Hub v2，您需要默认用户名和密码，它们印在 Hub 底部。

3. 使用通过 [Insteon 配置面板](#insteon-configuration-panel)向 Insteon 集成添加设备的说明，将设备添加到 Hub。

一旦您的设备重新与 Hub 配对，它们将自动出现在 Home Assistant 中。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}

移除集成不会改变 Insteon 网络本身。设备仍与调制解调器保持配对，并继续通过其现有链接工作。如果您要淘汰调制解调器，请先对每个设备使用 Insteon 面板中的**删除设备**功能。这会移除每个设备中存储的指向调制解调器的链接，并且需要调制解调器仍处于连接状态。将调制解调器恢复出厂设置是不够的：它只会清除调制解调器自身的链接数据库，而存储在您设备中的记录仍会指向它。
