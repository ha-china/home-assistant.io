---
title: "Power off the host system"
action: hassio.host_shutdown
domain: hassio
description: "Powers off the host system."
related_actions:
  - hassio.host_reboot
related:
  - docs: /common-tasks/general/restarting/#shutting-down-the-system
    title: Shutting down the system
---
使用此动作可以关闭运行 Home Assistant 的主机系统。这将关闭整台机器，包括操作系统和所有应用程序。

{% warning %}
关机后，系统将保持关闭状态，直到您手动重新开机。Home Assistant 无法自行重新启动，因此只有在您有办法重新为机器通电时才使用此动作。
{% endwarning %}

{% include actions/ui_header.md %}

要在自动化或脚本中关闭主机：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 搜索并选择 **Home Assistant Supervisor：关闭主机系统**。
6. 选择**保存**。

### UI 中的选项

此动作没有选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `hassio.host_shutdown`。它不接受任何选项：

{% example %}
action: |
  action: hassio.host_shutdown
{% endexample %}

### YAML 中的选项

此动作没有选项。

## 温馨提示

- 只有管理员才能运行此动作。
- 此动作仅在您运行 {% term "Home Assistant Operating System" %} 或 Supervised 安装方式时可用。在 {% term "Home Assistant Container" %} 或 {% term "Home Assistant Core" %} 上不可用。
- 一个常见的用途是在拔掉电源或移动机器之前安全关机，例如在停电期间由 <abbr title="uninterruptible power supply">UPS</abbr> 电量过低触发。

{% include actions/stuck.md %}

{% include actions/related.md %}
