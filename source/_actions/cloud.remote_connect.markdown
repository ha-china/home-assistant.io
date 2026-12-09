---
title: "启用 Home Assistant Link 远程访问"
action: cloud.remote_connect
domain: cloud
description: "通过 Home Assistant Link 开启对 Home Assistant 的远程访问。"
related_actions:
  - cloud.remote_disconnect
---

使用此动作通过 Home Assistant Link 开启远程访问。开启远程访问后，你可以使用 Nabu Casa URL 从家庭网络外部访问你的 Home Assistant。

此动作与 {% my link title="**Settings** > **Home Assistant Link**" %} > **Remote access** 下 **Remote connection** 卡片上的开关功能相同。该设置会被保留，重启后也是如此。

{% include actions/ui_header.md %}

要从自动化或脚本中启用远程访问：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你正在新建自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在别的对象调用它们时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Home Assistant Link: Enable Home Assistant Link remote access**。
6. 选择 **Save**。

此动作不支持目标。在界面中，系统不会提示你选择区域、设备、实体或标签。

### 界面中的选项

此动作在界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `cloud.remote_connect`。一个基本示例如下：

{% example %}
action: |
  action: cloud.remote_connect
{% endexample %}

### YAML 中的选项

此动作在 YAML 中没有其他选项。

## 须知

- 你需要登录 [Home Assistant Link](/home-assistant/integrations/cloud/) 才能让远程访问正常工作。
- 只有管理员才能运行此动作。
- 要再次关闭远程访问，请使用[禁用 Home Assistant Link 远程访问](/home-assistant/actions/cloud.remote_disconnect/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：离家时开启远程访问

仅在你真正需要时才开启远程访问。此自动化会在你离家时开启它。

- **触发器**：离开区域（Zone left）
  - **目标**：你
  - **区域**：家
- **动作**：Home Assistant Link: Enable Home Assistant Link remote access

{% details "离家时开启远程访问的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on remote access when I leave"
  triggers:
    - trigger: zone.left
      target:
        entity_id: person.you
      options:
        zone: zone.home
  actions:
    - action: cloud.remote_connect
{% endexample %}

{% enddetails %}

### 自动化：每天早上开启远程访问

如果你在夜间关闭远程访问，此自动化会在 07:00 将其重新开启，以便你出门时它已就绪。

- **触发器**：时间
  - **时间**：07:00
- **动作**：Home Assistant Link: Enable Home Assistant Link remote access

{% details "每天早上开启远程访问的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on remote access every morning"
  triggers:
    - trigger: time
      at: "07:00:00"
  actions:
    - action: cloud.remote_connect
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
