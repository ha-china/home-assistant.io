---
title: "重新加载地理位置区域"
action: zone.reload
domain: zone
description: "从 YAML 配置中重新加载地理位置区域。"
---

使用此操作可以重新从 YAML 配置中加载地理位置区域，而无需重启 Home Assistant。在 YAML 中修改了地理位置区域后运行此操作，更改会立即生效。

在 UI 中于 {% my zones title="**设置** > **区域、标签与地理位置区域**" %} 下创建的地理位置区域是单独存储的，不受此操作影响。

{% include actions/ui_header.md %}

在自动化或脚本中重新加载地理位置区域：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Zone: Reload zones**。
6. 选择 **保存**。

此操作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签。只有拥有管理员权限的用户才能运行此操作。

### UI 中的选项

此操作在 UI 中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `zone.reload`。一个基本示例如下：

{% example %}
action: |
  action: zone.reload
{% endexample %}

这会从您的 YAML 配置中重新加载地理位置区域。

### YAML 中的选项

此操作没有任何选项。

## 了解更多

- 从 YAML 配置中删除的地理位置区域会消失，新添加的会显示出来。
- 默认的家庭地理位置区域来自您的常规设置。如果您在 YAML 中覆盖了它，此操作会重新加载该配置。
- 要一步重新加载所有支持此功能的内容，请使用 [重新加载所有 Home Assistant 配置](/home-assistant/actions/homeassistant.reload_all/) 动作。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
