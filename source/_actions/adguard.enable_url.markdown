---
title: "启用 URL"
action: adguard.enable_url
domain: adguard
description: "启用 AdGuard Home 中的过滤订阅。"
related_actions:
  - adguard.disable_url
  - adguard.add_url
  - adguard.remove_url
  - adguard.refresh
  - adguard.pause_protection
---

**AdGuard Home: Enable URL** 动作会开启一个之前被关闭的过滤订阅。AdGuard Home 将重新开始拦截该列表中的域名，而无需您从头重新添加列表。

这与[禁用 URL](/home-assistant/actions/adguard.disable_url/) 搭配使用效果很好，可以按计划开启和关闭拦截列表，例如在写作业时间或就寝时间开启更严格的列表。

{% include actions/ui_header.md %}

要从自动化或脚本中启用过滤订阅：

1. 进入 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **AdGuard Home: Enable URL**。
6. 输入要启用的过滤列表的 **URL**。
7. 选择**保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
URL:
  description: 要启用的过滤订阅 URL。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `adguard.enable_url`。一个基本示例如下：

{% example %}
action: |
  action: adguard.enable_url
  data:
    url: "https://www.example.com/filter/1.txt"
{% endexample %}

这会重新开启匹配的过滤订阅。

### YAML 中的选项

{% options_yaml %}
url:
  description: >
    要启用的过滤订阅 URL。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 该列表必须已经添加到 AdGuard Home 中。要让全新的列表上线，请改用[添加 URL](/home-assistant/actions/adguard.add_url/)。
- 要立即应用规则而不是等待下一次计划更新，请在此动作之后执行[刷新](/home-assistant/actions/adguard.refresh/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在就寝时间启用更严格的拦截列表

每天晚上为孩子们的设备开启更严格的拦截列表，并刷新 AdGuard Home 使其立即生效。

- **触发器**：时间，20:00
- **动作**：AdGuard Home: Enable URL，随后执行 AdGuard Home: Refresh

{% details "在就寝时间启用拦截列表的 YAML 示例" %}

{% example %}
automation: |
  alias: "Enable bedtime blocklist"
  triggers:
    - trigger: time
      at: "20:00:00"
  actions:
    - action: adguard.enable_url
      data:
        url: "https://www.example.com/bedtime-blocklist.txt"
    - action: adguard.refresh
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
