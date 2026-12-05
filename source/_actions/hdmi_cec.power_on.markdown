---
title: "开机"
action: hdmi_cec.power_on
domain: hdmi_cec
description: "开启 HDMI-CEC 总线上所有支持此功能的设备。"
related_actions:
  - hdmi_cec.standby
  - hdmi_cec.select_device
  - hdmi_cec.update
  - hdmi_cec.send_command
  - hdmi_cec.volume
---

**HDMI-CEC：开机** 动作会唤醒 HDMI-CEC 总线上所有支持通过 CEC 开机的设备。它会发送一条命令，让已连接的设备（例如电视、AV 接收器或媒体播放器）一起执行。

这在“电影之夜”自动化开场时很方便，只需轻点一下即可同时开启屏幕和音响系统。

{% include actions/ui_header.md %}

要从自动化或脚本中开启 HDMI-CEC 设备：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果正在设置新自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **HDMI-CEC：开机**。
6. 选择 **保存**。

此动作不支持目标。在界面中，不会提示你选择区域、设备、实体或标签。

### 界面中的选项

此动作在界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `hdmi_cec.power_on`。基本示例如下：

{% example %}
action: |
  action: hdmi_cec.power_on
{% endexample %}

这会开启所有支持该命令的 CEC 设备。

### YAML 中的选项

此动作在 YAML 中没有其他选项。

## 须知

- 只有支持 CEC 开机命令的设备才会响应。有些设备会忽略该命令，或仅在它们为活动信号源时才会唤醒。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：为电影之夜开启屏幕和音响

当你开始电影之夜时，一次性开启所有已连接的 CEC 设备。

- **触发器**：状态改变
  - **实体**：电影之夜辅助元素
  - **变为**：开启
- **动作**：HDMI-CEC：开机

{% details "电影之夜开启设备的 YAML 示例" %}

{% example %}
automation: |
  alias: "Power on for movie night"
  triggers:
    - trigger: state
      entity_id: input_boolean.movie_night
      to: "on"
  actions:
    - action: hdmi_cec.power_on
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
