---
title: "刷新"
action: adguard.refresh
domain: adguard
description: "刷新 AdGuard Home 中的所有过滤订阅。"
related_actions:
  - adguard.add_url
  - adguard.remove_url
  - adguard.enable_url
  - adguard.disable_url
  - adguard.pause_protection
---

**AdGuard Home: Refresh** 动作会让 AdGuard Home 重新下载其所有过滤订阅，并获取最新的拦截规则。这能让您的拦截列表保持最新，并立即应用任何更改。

它与其他动作搭配使用效果很好。在添加或启用一个列表后，执行一次刷新可以让新规则立即生效，而无需等待 AdGuard Home 的下一次计划更新。

{% include actions/ui_header.md %}

要在自动化或脚本中刷新您的过滤订阅：

1. 进入 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **AdGuard Home: Refresh**。
6. _可选_：打开 **Force** 以绕过 AdGuard Home 的更新限流。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Force:
  description: 强制更新，绕过 AdGuard Home 的限流。常规刷新时请保持关闭。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `adguard.refresh`。一个基本示例如下：

{% example %}
action: |
  action: adguard.refresh
{% endexample %}

这会刷新 AdGuard Home 中的所有过滤订阅。

### YAML 中的选项

{% options_yaml %}
force:
  description: >
    强制更新，绕过 AdGuard Home 的限流。常规刷新时请省略此项。
  required: false
  type: boolean
  default: false
{% endoptions_yaml %}

## 了解更多

- AdGuard Home 通常会对过滤更新进行限流以减少负载。只有在需要立即更新规则时才打开 **Force**，并请谨慎使用。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：每晚刷新拦截列表

通过每天在所有人熟睡时刷新一次，让您的拦截列表保持最新。

- **触发器**：时间，04:00
- **动作**：AdGuard Home: Refresh

{% details "YAML example for a nightly blocklist refresh" %}

{% example %}
automation: |
  alias: "Refresh AdGuard Home blocklists nightly"
  triggers:
    - trigger: time
      at: "04:00:00"
  actions:
    - action: adguard.refresh
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
