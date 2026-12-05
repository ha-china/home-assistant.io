---
title: "重新加载配置条目"
action: homeassistant.reload_config_entry
domain: homeassistant
description: "在不重启 Home Assistant 的情况下重新加载集成的配置条目。"
related_actions:
  - homeassistant.reload_all
  - homeassistant.update_entity
---

使用此操作可以重新加载单个集成的配置条目。重新加载会卸载并重新设置该条目，这是在无需重启整个 Home Assistant 的情况下恢复无响应集成的一种快速方法。一个常见的用途是在集成的设备或服务短暂不可用后重新连接该集成。

选择要重新加载的配置条目，Home Assistant 将只重新加载该条目。

只有拥有管理员权限的用户才能运行此操作。

{% include actions/ui_header.md %}

要从自动化或脚本中重新加载配置条目：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Home Assistant Core Integration: Reload config entry**。
6. 对于 **Config entry ID**，选择要重新加载的配置条目。
7. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Config entry ID:
  description: 要重新加载的配置条目。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `homeassistant.reload_config_entry`。要通过 ID 重新加载配置条目：

{% example %}
action: |
  action: homeassistant.reload_config_entry
  data:
    entry_id: "8d1f3a2b9c4e5f60718293a4b5c6d7e8"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
entry_id:
  description: 要重新加载的配置条目。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 重新加载会短暂卸载该集成，因此在重新设置期间其实体（entity）会暂时不可用。

{% include actions/stuck.md %}

{% include actions/related.md %}
