---
title: "禁用 Home Assistant Link 远程访问"
action: cloud.remote_disconnect
domain: cloud
description: "关闭通过 Home Assistant Link 对您的 Home Assistant 的远程访问。"
related_actions:
  - cloud.remote_connect
---

使用此动作可以关闭通过 Home Assistant Link 的远程访问。关闭远程访问后，您将无法再通过 Nabu Casa URL 从家庭网络之外访问您的 Home Assistant。其他 Home Assistant Link 功能（如语音助手和备份）仍可正常使用。

这与 {% my link title="**设置** > **Home Assistant Link**" %} > **远程访问** 下 **远程连接** 卡片上的开关作用相同。该设置会被保留，重启后依然有效。

{% include actions/ui_header.md %}

在自动化或脚本中禁用远程访问：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在创建新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Home Assistant Link: Disable Home Assistant Link remote access**。
6. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

此动作在用户界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `cloud.remote_disconnect`。一个基本示例如下：

{% example %}
action: |
  action: cloud.remote_disconnect
{% endexample %}

### YAML 中的选项

此动作在 YAML 中没有其他选项。

## 了解更多

- 您需要登录 [Home Assistant Link](/home-assistant/integrations/cloud/) 才能使用远程访问。
- 只有管理员才能运行此动作。
- 如果您在外出时运行此动作，远程访问会立即失效。若要之后能够远程重新开启，请先在 **远程访问** 下启用 **允许远程激活远程访问**。
- 要重新开启远程访问，请使用 [启用 Home Assistant Link 远程访问](/home-assistant/actions/cloud.remote_connect/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：到家时关闭远程访问

当您在家时，您通过本地网络访问 Home Assistant。此自动化会在您到家时关闭远程访问。

- **触发器**：进入地理区域（zone）
  - **目标**：您
  - **地理区域**：家
- **动作**：Home Assistant Link: Disable Home Assistant Link remote access

{% details "到家时关闭远程访问的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off remote access when I get home"
  triggers:
    - trigger: zone.entered
      target:
        entity_id: person.you
      options:
        zone: zone.home
  actions:
    - action: cloud.remote_disconnect
{% endexample %}

{% enddetails %}

### 自动化：夜间关闭远程访问

每天午夜关闭远程访问。可与早上重新开启远程访问的自动化配合使用。

- **触发器**：时间
  - **时间**：00:00
- **动作**：Home Assistant Link: Disable Home Assistant Link remote access

{% details "夜间关闭远程访问的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off remote access at night"
  triggers:
    - trigger: time
      at: "00:00:00"
  actions:
    - action: cloud.remote_disconnect
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
