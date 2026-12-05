---
title: "选择设备"
action: hdmi_cec.select_device
domain: hdmi_cec
description: "将某个 HDMI-CEC 设备设为活动信号源。"
related_actions:
  - hdmi_cec.power_on
  - hdmi_cec.standby
  - hdmi_cec.update
  - hdmi_cec.send_command
  - hdmi_cec.volume
---

**HDMI-CEC：选择设备** 动作会将某个 HDMI-CEC 设备设为活动信号源，从而让电视切换到对应的输入源。它相当于按遥控器上的输入按钮并选择例如你的媒体播放器或游戏主机，只是通过 CEC 实现。

你可以利用它在自动化中直接跳转到正确的输入源，例如在开始播放电影时把电视切换到你的流媒体盒子。

{% include actions/ui_header.md %}

要从自动化或脚本切换到某个 HDMI-CEC 设备：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开已有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他对象调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **HDMI-CEC：选择设备**。
6. 输入你想要设为活动信号源的 **设备**。
7. 选择 **保存**。

此动作不支持目标（target）。在 UI 中，不会提示你选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
Device:
  description: 要选择的设备。可使用实体 ID、物理地址或配置中的别名。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，请使用 `hdmi_cec.select_device` 引用此动作。一个基本示例如下：

{% example %}
action: |
  action: hdmi_cec.select_device
  data:
    device: "Chromecast"
{% endexample %}

这会将你指定的设备设为电视上的活动信号源。

### YAML 中的选项

{% options_yaml %}
device:
  description: >
    The device to select. Use an entity ID, a physical address, or an
    alias from your configuration.
  required: true
  type: string
{% endoptions_yaml %}

## 须知

- 你可以通过三种方式引用设备：使用 `hdmi_cec` 配置中的别名（`"Chromecast"`）、实体 ID（`"switch.hdmi_3"`）或物理地址（`"1.1.0.0"`）。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：电影之夜切换到流媒体盒子

当电影之夜开始时，将你的流媒体盒子设为活动信号源，让电视显示正确的输入源。

- **触发器**：状态改变
  - **实体**：电影之夜辅助元素
  - **变为**：开启
- **动作**：HDMI-CEC：选择设备

{% details "切换到设备的 YAML 示例" %}

{% example %}
automation: |
  alias: "Switch to streaming box"
  triggers:
    - trigger: state
      entity_id: input_boolean.movie_night
      to: "on"
  actions:
    - action: hdmi_cec.select_device
      data:
        device: "Chromecast"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
