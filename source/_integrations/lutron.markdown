---
description: 如何在 Home Assistant 中使用 Lutron 设备的说明。
ha_release: 0.37
ha_domain: lutron
---

[Lutron](https://www.lutron.com/) 是一家美国的照明控制公司。他们拥有多条家居自动化产品线，用于管理灯光开关/调光器、占用传感器和 HVAC 控制。Home Assistant 中的 `lutron` 集成负责与这些系统的主集线器进行通信。

目前仅支持与 RadioRA 2 主中继器（Main Repeater）通信，并且仅支持灯光开关、调光器以及 seeTouch 键盘场景。

配置完成后，`lutron` 集成会自动发现由 Lutron 的 RadioRA 2 软件所配置的区域及其关联的开关/调光器。每个区域将被视为一个独立的分组。

## 前提条件

要在你的安装中使用 Lutron RadioRA 2 设备，你需要先在 Lutron 编程软件中创建一个用户名/密码。一旦设置了 telnet 用户名/密码，你就可以按照下一章的说明进行操作。

{% include integrations/config_flow.md %}

{% tip %}
建议为你的主中继器分配一个静态 IP 地址。这样可以确保其 IP 地址不会变化，因此即使它重启后获得了不同的 IP 地址，你也无需更改 `host`。
{% endtip %}

{% important %}
如果你使用的是 RadioRA2 软件 12 或更高版本，默认情况下不会配置密码为 `integration` 的默认 `lutron` 用户。要配置新的 telnet 用户，请在你的项目中前往 **Settings** > **Integration**，并添加一个新的 telnet 登录。配置完成后，使用传输（transfer）选项卡将你的更改推送到 RadioRA2 主中继器。
{% endimportant %}

## 键盘按键

键盘按键操作通过事件实体（event entity）提供。

## 键盘 LED

Lutron seeTouch、Hybrid seeTouch 和 Tabletop seeTouch 键盘上的每个全宽按钮都有一个 LED，可以由 Home Assistant 控制。

键盘 LED 以 `select` 实体的形式呈现，允许你从以下选项中进行选择：

- **Off**：LED 熄灭。
- **On**：LED 点亮。
- **Slow Flash**：LED 每秒闪烁一次（1 Hz）。
- **Fast Flash**：LED 每秒闪烁十次（10 Hz）。

要在自动化或脚本中控制这些 LED，请使用 `select.select_option` 动作，并严格按照上面列出的名称提供选项。

为了向后兼容，还提供了旧版 `switch` 实体。执行 `switch.turn_off` 或 `switch.turn_on` 动作将控制键盘 LED。这些实体已被弃用，并将在未来的版本中移除。

请记住，Lutron 系统还会独立于 Home Assistant 控制 LED 状态，具体取决于 RadioRA2 系统的编程。这也意味着你可以查询 LED 状态来确定某个场景是否处于活动状态，因为 LED 会被 RadioRA2 中继器点亮。这包括主中继器键盘按钮的“虚拟”LED；即使没有物理按钮或 LED，RadioRA2 系统也会跟踪这些场景，并“点亮”可供查询的 LED。

如果某个按钮在 RadioRA2 系统中未被编程用于控制任何灯光或其他设备，但在编程软件中被赋予了名称，它将可用于在 Home Assistant 中触发事件。然而，由于无法让没有关联设备的按钮上的场景处于“活动”状态，主中继器会在按钮按下几秒后自动熄灭键盘 LED。如果你希望 Home Assistant 在按钮按下后点亮 LED，你需要延迟几秒再执行点亮 LED 的动作，以便该动作在主中继器发送关闭命令之后到达。

## 场景

此集成使用键盘编程来识别场景。目前，它支持 seeTouch、Hybrid seeTouch、主中继器、Homeowner 键盘、Pico 以及 seeTouch RF 桌面键盘。
Lutron 场景平台允许你控制编程到 seeTouch 键盘中的场景。

设置完成后，场景将使用区域、键盘和按钮名称显示在 Home Assistant 中。

## 占用传感器

任何已配置的 Powr Savr 占用传感器都将被添加为占用二进制传感器。Lutron 按区域报告占用情况，而不是报告单个传感器。灵敏度和超时设置在传感器本身上进行控制，而不是在软件中。

## 自动化示例

``` yaml
- alias: "keypad button pressed notification"
  triggers:
    - trigger: event
      event_type: lutron_event
      event_data:
        id: office_pico_on
        action: single
  actions:
    - action: notify.telegram
      data:
        message: "pico just turned on!"
```
