---
title: "禁用 URL"
action: adguard.disable_url
domain: adguard
description: "禁用 AdGuard Home 中的过滤器订阅。"
related_actions:
  - adguard.enable_url
  - adguard.add_url
  - adguard.remove_url
  - adguard.refresh
  - adguard.pause_protection
---

**AdGuard Home: Disable URL** 动作会关闭一个过滤器订阅，但不会将其移除。AdGuard Home 会保留该列表，但会停止拦截其中的域名，直到你重新将其开启。

当你想暂时放宽过滤、稍后再恢复时，可以使用此动作。由于订阅仍然保留在原处，你可以随时通过 [Enable URL](/home-assistant/actions/adguard.enable_url/) 重新开启它，因此这两者非常适合搭配用于定时拦截。

{% include actions/ui_header.md %}

要在自动化或脚本中禁用过滤器订阅：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **AdGuard Home: Disable URL**。
6. 输入要禁用的过滤列表的 **URL**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
URL:
  description: 要禁用的过滤器订阅 URL。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `adguard.disable_url`。一个基本示例如下：

{% example %}
action: |
  action: adguard.disable_url
  data:
    url: "https://www.example.com/filter/1.txt"
{% endexample %}

这会关闭匹配的过滤器订阅，同时将其保留在 AdGuard Home 中。

### YAML 中的选项

{% options_yaml %}
url:
  description: >
    要禁用的过滤器订阅 URL。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 订阅会保留在 AdGuard Home 中，因此你之后可以通过 [Enable URL](/home-assistant/actions/adguard.enable_url/) 重新开启它。
- 如果要彻底移除一个列表而不仅仅是关闭它，请使用 [Remove URL](/home-assistant/actions/adguard.remove_url/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：就寝时间后放宽过滤

在早上关闭较严格的就寝拦截列表，以恢复正常浏览。

- **触发器**：时间，07:00
- **动作**：AdGuard Home: Disable URL

{% details "YAML example for disabling a blocklist in the morning" %}

{% example %}
automation: |
  alias: "Disable bedtime blocklist"
  triggers:
    - trigger: time
      at: "07:00:00"
  actions:
    - action: adguard.disable_url
      data:
        url: "https://www.example.com/bedtime-blocklist.txt"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
