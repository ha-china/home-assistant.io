---
title: "待机"
action: hdmi_cec.standby
domain: hdmi_cec
description: "将 HDMI-CEC 总线上所有支持此功能的设备置于待机状态。"
related_actions:
  - hdmi_cec.power_on
  - hdmi_cec.select_device
  - hdmi_cec.update
  - hdmi_cec.send_command
  - hdmi_cec.volume
---

**HDMI-CEC: 待机**动作会将 HDMI-CEC 总线上所有支持该功能的设备置于待机状态。它发送一条命令，您的电视、AV 功放和其他已连接的设备会共同响应。

这是[开机](/home-assistant/actions/hdmi_cec.power_on/)的天然对应操作。当您离开房间或准备睡觉时，可以用它一步关闭屏幕和音响系统。

{% include actions/ui_header.md %}

要在自动化或脚本中将 HDMI-CEC 设备置于待机状态：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当…时**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **HDMI-CEC: 待机**。
6. 选择**保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

此动作在用户界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `hdmi_cec.standby`。一个基本示例如下：

{% example %}
action: |
  action: hdmi_cec.standby
{% endexample %}

这会将所有支持该命令的 CEC 设备置于待机状态。

### YAML 中的选项

此动作在 YAML 中没有其他选项。

## 了解更多

- 只有支持 CEC 待机命令的设备才会响应。某些设备会忽略该命令，或者当它们仍是当前活动信号源时保持开启。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：所有人离家时进入待机

当最后一个人离开家时，将所有已连接的 CEC 设备置于待机状态。

- **触发器**：地理区域（zone）占用已清空
  - **地理区域**：Home (`zone.home`)
- **动作**：HDMI-CEC: 待机

{% details "离家时进入待机的 YAML 示例" %}

{% example %}
automation: |
  alias: "Standby when away"
  triggers:
    - trigger: zone.occupancy_cleared
      options:
        zone: zone.home
  actions:
    - action: hdmi_cec.standby
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
