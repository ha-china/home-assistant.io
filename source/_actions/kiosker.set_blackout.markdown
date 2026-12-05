---
title: "设置黑屏"
action: kiosker.set_blackout
domain: kiosker
description: "在 Kiosker 设备上显示或隐藏黑屏覆盖层，可选带消息、图标和关闭按钮。"
since: "2026.5"
related_actions:
  - kiosker.navigate_url
---

**Kiosker：设置黑屏** 动作会在你的 Kiosker 设备上显示全屏覆盖层。你可以用它来显示状态消息、在会议期间隐藏屏幕，或在某个条件解除前阻止显示。你可以使用消息、图标、颜色和关闭按钮来自定义覆盖层。

要再次隐藏覆盖层，请在调用此动作时关闭 **可见**，或使用 UI 中的 **清除黑屏** 按钮实体。

{% include actions/ui_header.md %}

要从自动化或脚本显示黑屏覆盖层：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Kiosker：设置黑屏**。
6. 在 **设备** 下，选择你的 Kiosker 设备。
7. 打开 **可见** 以显示覆盖层，或关闭以隐藏它。
8. _可选_：添加消息、自定义颜色、图标或关闭按钮。
9. 选择 **保存**。

### UI 中的选项

{% options_ui %}
设备:
  description: 要应用黑屏覆盖层的 Kiosker 设备。
  required: true
可见:
  description: 是否显示或隐藏黑屏覆盖层。默认为打开。
  required: false
文本:
  description: 要在覆盖层上显示的消息。
  required: false
背景:
  description: 覆盖层的背景颜色，采用 RGB 格式，例如 `[10, 10, 60]`。默认为黑色。
  required: false
前景:
  description: 覆盖层的文本颜色，采用 RGB 格式。默认为白色。
  required: false
图标:
  description: 要在覆盖层上显示的图标。输入图标的 SF Symbols 名称，例如 `person.2.fill`。
  required: false
过期时间:
  description: 覆盖层保持可见多少秒后自动消失。设置为 `0` 可使其保持可见，直到手动清除。默认为 60 秒。
  required: false
可关闭:
  description: 启用后，覆盖层上会出现一个按钮，用户可通过点击将其关闭。默认为关闭。
  required: false
按钮背景:
  description: 关闭按钮的背景颜色，采用 RGB 格式。默认为白色。
  required: false
按钮前景:
  description: 关闭按钮的文本颜色，采用 RGB 格式。默认为黑色。
  required: false
按钮文本:
  description: 关闭按钮的标签。
  required: false
声音:
  description: 覆盖层出现时要播放的声音。输入 SystemSoundID 数字，例如 `1007`。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `kiosker.set_blackout`。一个基本示例如下：

{% example %}
action: |
  action: kiosker.set_blackout
  data:
    device_id: YOUR_DEVICE_ID
    visible: true
    text: "Be right back"
    expire: 300
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要应用黑屏覆盖层的 Kiosker 设备 ID。
  required: true
  type: string
visible:
  description: >
    是否显示或隐藏黑屏覆盖层。
  required: false
  type: boolean
  default: true
text:
  description: >
    要在黑屏覆盖层上显示的消息。
  required: false
  type: string
background:
  description: >
    覆盖层的背景颜色，采用 RGB 格式。由三个 0 到 255 之间的整数组成的列表，分别表示红色、绿色和蓝色。默认为黑色（`[0, 0, 0]`）。
  required: false
  type: list
foreground:
  description: >
    覆盖层的文本颜色，采用 RGB 格式。由三个 0 到 255 之间的整数组成的列表，分别表示红色、绿色和蓝色。默认为白色（`[255, 255, 255]`）。
  required: false
  type: list
icon:
  description: >
    要在覆盖层上显示的图标。输入 SF Symbols 名称，例如 `person.2.fill`。
  required: false
  type: string
expire:
  description: >
    覆盖层保持可见多少秒后自动消失。使用 `0` 可使其保持可见，直到手动清除。最大值为 3600 秒。
  required: false
  type: integer
  default: 60
dismissible:
  description: >
    用户是否可以通过点击按钮关闭覆盖层。
  required: false
  type: boolean
  default: false
button_background:
  description: >
    关闭按钮的背景颜色，采用 RGB 格式。由三个 0 到 255 之间的整数组成的列表，分别表示红色、绿色和蓝色。默认为白色（`[255, 255, 255]`）。
  required: false
  type: list
button_foreground:
  description: >
    关闭按钮的文本颜色，采用 RGB 格式。由三个 0 到 255 之间的整数组成的列表，分别表示红色、绿色和蓝色。默认为黑色（`[0, 0, 0]`）。
  required: false
  type: list
button_text:
  description: >
    关闭按钮的标签。
  required: false
  type: string
sound:
  description: >
    覆盖层出现时要播放的声音，由其 SystemSoundID 数字标识，例如 `"1007"`。
  required: false
  type: string
{% endoptions_yaml %}

## 须知

- 覆盖层会覆盖屏幕上的所有内容，包括浏览器和其下方的任何内容。
- 如果设置了 `expire`，覆盖层会在指定秒数后自动消失。显示新的覆盖层始终会重置此计时器。
- 要清除当前的黑屏，请再次调用此动作并设置 `visible: false`。你也可以在 Home Assistant 的 Kiosker 设备页面中使用 **清除黑屏** 按钮实体。
- SF Symbols 是 Apple 设备的图标库。你可以在 [Apple SF Symbols 页面](https://developer.apple.com/sf-symbols/) 浏览可用图标。
- SystemSoundID 是一个用于标识 iOS 系统声音的数字。你可以在 [iOS 系统声音库](https://github.com/TUNER88/iOSSystemSoundsLibrary) 中浏览可用的 ID。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 动作：显示带自定义颜色的可关闭覆盖层

显示一个带样式的覆盖层，用户准备好后可以点击将其关闭。

- **动作**：Kiosker：设置黑屏
  - **设备**：会议室显示屏
  - **可见**：打开
  - **文本**：`Meeting in progress`
  - **图标**：`person.2.fill`
  - **可关闭**：打开
  - **按钮文本**：`Dismiss`
  - **背景颜色**：`[10, 10, 60]`
  - **前景颜色**：`[255, 255, 255]`
  - **过期时间**：`3600` 秒
  - **按钮背景颜色**：`[255, 255, 255]`
  - **按钮前景颜色**：`[10, 10, 60]`
  - **声音**：`1007`

{% details "YAML example for a dismissible overlay with custom colors" %}

{% example %}
action: |
  action: kiosker.set_blackout
  data:
    device_id: YOUR_DEVICE_ID
    visible: true
    text: "Meeting in progress"
    background:
      - 10
      - 10
      - 60
    foreground:
      - 255
      - 255
      - 255
    icon: "person.2.fill"
    expire: 3600
    dismissible: true
    button_background:
      - 255
      - 255
      - 255
    button_foreground:
      - 10
      - 10
      - 60
    button_text: "Dismiss"
    sound: "1007"
{% endexample %}

{% enddetails %}

### 自动化：无人在家时让显示屏黑屏

当所有人都离开时，覆盖屏幕，以便家中无人时显示屏不显示任何内容。

- **触发器**：区域占用已清除
  - **区域**：Home (`zone.home`)
- **动作**：Kiosker：设置黑屏
  - **设备**：客厅信息屏
  - **可见**：打开
  - **过期时间**：`0` 秒

{% details "YAML example for blacking out when no one is home" %}

{% example %}
automation: |
  alias: "Black out display when no one is home"
  triggers:
    - trigger: zone.occupancy_cleared
      options:
        zone: zone.home
  actions:
    - action: kiosker.set_blackout
      data:
        device_id: YOUR_DEVICE_ID
        visible: true
        expire: 0
{% endexample %}

{% enddetails %}

### 自动化：有人到家时清除黑屏

当第一个人到家时，移除覆盖层并恢复正常显示。

- **触发器**：检测到区域占用
  - **区域**：Home (`zone.home`)
- **动作**：Kiosker：设置黑屏
  - **设备**：客厅信息屏
  - **可见**：关闭

{% details "YAML example for clearing the blackout on arrival" %}

{% example %}
automation: |
  alias: "Clear kiosk blackout on arrival"
  triggers:
    - trigger: zone.occupancy_detected
      options:
        zone: zone.home
  actions:
    - action: kiosker.set_blackout
      data:
        device_id: YOUR_DEVICE_ID
        visible: false
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
