---
title: "关闭供暖增强"
action: hive.boost_heating_off
domain: hive
description: "关闭 Hive 供暖区域或散热器阀上的增强模式。"
related_actions:
  - hive.boost_heating_on
  - hive.boost_hot_water
---

**Hive: 关闭供暖增强**（Boost heating off）动作会关闭 Hive 供暖区域或散热器阀上正在进行的增强模式。该区域会立即恢复到其计划安排。

{% include actions/ui_header.md %}

要在自动化或脚本中关闭供暖增强：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当**（When）部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行**（Then do）部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Hive: 关闭供暖增强**。
6. 在 **实体** 下选择供暖区域或散热器阀。
7. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Entity:
  description: 要停止增强的 Hive 供暖区域或散热器阀。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `hive.boost_heating_off`。一个基本示例如下：

{% example %}
action: |
  action: hive.boost_heating_off
  data:
    entity_id: climate.heating
{% endexample %}

这会关闭 `climate.heating` 上的增强模式。

此动作不支持目标。请改为在 `data` 部分中使用 `entity_id` 指定供暖区域或散热器阀。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
