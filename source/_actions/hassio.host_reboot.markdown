---
title: "重启主机系统"
action: hassio.host_reboot
domain: hassio
description: "重启主机系统。"
related_actions:
  - hassio.host_shutdown
related:
  - docs: /common-tasks/general/restarting/#rebooting-the-system
    title: 重启系统
---

使用此动作重启 Home Assistant 所运行的主机系统。这会重启整台机器，而不仅仅是 Home Assistant，因此所有应用和操作系统都会随之重启。

{% caution %}
重启主机期间，Home Assistant 和您的所有应用将暂时不可用。家中任何在此期间依赖 Home Assistant 的人都将无法访问，直到系统恢复运行。
{% endcaution %}

{% include actions/ui_header.md %}

要在自动化或脚本中重启主机：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Home Assistant Supervisor: Reboot the host system**。
6. 选择 **保存**。

### 界面中的选项

此动作没有选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `hassio.host_reboot`。它不接受任何选项：

{% example %}
action: |
  action: hassio.host_reboot
{% endexample %}

### YAML 中的选项

此动作没有选项。

## 了解更多

- 只有管理员才能运行此动作。
- 此动作仅在您运行 {% term "Home Assistant Operating System" %} 或 Supervised 安装方式时可用。在 {% term "Home Assistant Container" %} 或 {% term "Home Assistant Core" %} 上不可用。
- 当您需要干净地重启整台机器时，通常可以从 {% my tools_actions title="**设置** > **工具** > **动作**" %} 手动运行此动作。

{% include actions/stuck.md %}

{% include actions/related.md %}
