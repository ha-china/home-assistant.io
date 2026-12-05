---
title: "重新加载"
action: homekit.reload
domain: homekit
description: "重新加载 HomeKit 并重新处理 YAML 配置。"
related_actions:
  - homekit.reset_accessory
  - homekit.unpair
---

**HomeKit Bridge: Reload**（HomeKit Bridge：重新加载）动作会重新加载 HomeKit Bridge 集成，并重新处理其 YAML 配置。当您更改了以 YAML 定义的 HomeKit 设置，并希望 Home Assistant 在不重启的情况下应用这些更改时，可以使用此动作。

此动作仅重新加载在 YAML 中定义的 HomeKit 实例。它不会更改您在 UI 中管理的实例。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create**（创建）来新建一个。
3. 如果您正在设置新的自动化，请在 **When**（当）部分添加触发器。脚本不需要触发器。
4. 在 **Then do**（然后执行）部分，选择 **Add action**（添加动作）。
5. 在搜索框中搜索并选择 **HomeKit Bridge: Reload**。
6. 选择 **Save**（保存）。

此动作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签。

### UI 中的选项

此动作在 UI 中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `homekit.reload`：

{% example %}
action: |
  action: homekit.reload
{% endexample %}

这将重新加载 HomeKit 并重新处理您的 YAML 配置。

### YAML 中的选项

此动作在 YAML 中没有其他选项。

## 了解更多

- 只有管理员账户才能运行此动作。
- 此动作仅重新加载以 YAML 定义的 HomeKit 实例。您在 UI 中创建的实例不会被更改。
- 如果您没有更改过 YAML，运行此动作不会产生任何可见的变化。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在定时 YAML 同步后重新加载 HomeKit

如果另一个进程在设定时间之前更新了您的 HomeKit YAML，您可以调度此动作，让 Home Assistant 自动获取这些更改。

- **触发器**：时间
  - **At time**（在时间）：`03:05`
- **动作**：HomeKit Bridge: Reload

{% details "YAML example for reloading HomeKit after a scheduled sync" %}

{% example %}
automation: |
  alias: "Reload HomeKit after nightly YAML sync"
  triggers:
    - trigger: time
      at: "03:05:00"
  actions:
    - action: homekit.reload
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
