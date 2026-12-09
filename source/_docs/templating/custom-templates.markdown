---
title: "自定义模板与宏"
description: "通过 custom_templates 文件夹和宏，在整个配置中共享模板。"
related:
  - docs: /template-functions/as_function/
    title: "`as_function` 过滤器"
  - docs: /docs/templating/loops-and-conditions/
    title: 循环与条件
  - url: https://jinja.palletsprojects.com/en/stable/templates/#macros
    title: Jinja2 宏文档
  - url: https://jinja.palletsprojects.com/en/stable/templates/#import-context-behavior
    title: Jinja2 导入上下文行为
---

当你发现自己在两三个地方编写相同的模板时，就该把它保存一次并重复使用了。Home Assistant 为此提供了一个功能：`custom_templates` 文件夹。把模板文件放进去，配置中的每个自动化、脚本和模板实体都可以调用它。

本页内容是可选的。如果你刚开始学习模板，可以跳过它。当你发现自己到处复制粘贴相同的逻辑时，再回来看。

## 设置文件夹

在 Home Assistant 配置目录（即存放 `configuration.yaml` 的目录）中创建一个名为 `custom_templates` 的文件夹。在其中创建扩展名为 `.jinja` 的文件。要导入文件，请使用完整的文件名（包括 `.jinja`），例如 `formatter.jinja`。

```text
config/
├── configuration.yaml
├── automations.yaml
└── custom_templates/
    ├── formatter.jinja
    └── formatting/
        └── entities.jinja
```

你也可以用子文件夹来组织文件。要从子文件夹导入文件，请在名称中包含子文件夹，例如 `formatting/entities.jinja`。

Home Assistant 会在启动时，以及当你[重新加载自定义模板](#reloading-without-a-restart)时，加载此文件夹及其子文件夹中的所有 `.jinja` 文件。单个文件最大为 5 MiB。Home Assistant 会跳过更大的文件，因此导入它们会失败。

### 无需重启即可重新加载

当你编辑 `custom_templates` 中的文件时，Home Assistant 不会自动获取更改。你需要通过以下两种方式之一告诉它重新加载：

- 调用 {% my tools_perform_action service="homeassistant.reload_custom_templates" %} 动作。
- 前往 {% my tools_actions title="**Settings** > **Tools** > **Actions**" %} 并运行 `homeassistant.reload_custom_templates` 动作。

自定义模板的更改无需重启 Home Assistant。

## 共享宏

宏（macro）是一段可复用的模板，它接受参数并产生结果。宏非常适合那些反复使用的固定套路，比如以一致的方式格式化实体。

在 `custom_templates` 下的文件中定义宏。例如，`config/custom_templates/formatter.jinja`：

```jinja
{% macro format_entity(entity_id) %}
{{ state_attr(entity_id, 'friendly_name') }}: {{ states(entity_id) }}
{% endmacro %}
```

然后，在配置中其他任何模板里，导入该宏并使用它：

{% example %}
template: |
  {% from 'formatter.jinja' import format_entity %}
  {{ format_entity('sensor.outdoor_temperature') }}
  {{ format_entity('sensor.indoor_temperature') }}
output: |
  Outdoor temperature: 22.5
  Indoor temperature: 21.0
{% endexample %}

如果你更改了格式（比如想把状态放在前面），只需更新 `formatter.jinja`，每个导入它的自动化都会在下一次重新加载时采用新格式。

## 导入与包含

Home Assistant 支持两种常用的引入模板文件的方式：

- **`{% from 'file.jinja' import thing %}`** 从文件中加载特定的宏。当你想按名称调用宏时使用这种方式。
- **`{% include 'file.jinja' %}`** 运行整个文件，就像其内容位于当前位置一样。用于直接插入的内容。

对于大多数复用场景，`import` 更清晰，因为它使宏的名称保持明确。

被导入的宏看不到导入它的模板中的变量，例如 `trigger`、`this`，或你用 `{% set %}` 设置的变量。像 `states` 这样的函数仍然可用。要在宏中使用变量，请将其作为参数传入，或在导入时添加 `with context`，例如 `{% from 'formatter.jinja' import format_entity with context %}`。被包含（include）的文件无需 `with context` 即可看到这些变量。

## 返回值的宏

普通宏以文本作为结果。调用它时，你得到的是宏所写出的内容。这对格式化字符串来说没问题，但有时你想要一个能返回数字、列表或“是/否”答案的宏。

技巧是定义一个接受名为 `returns` 的特殊参数的宏，然后通过 [`as_function`](/home-assistant/template-functions/as_function/) 过滤器调用它。这使宏的行为像普通的函数调用一样。

{% example %}
template: |
  {% macro macro_is_switch(entity_name, returns) -%}
    {% do returns(entity_name.startswith('switch.')) %}
  {% endmacro -%}

  {% set is_switch = macro_is_switch | as_function -%}
  {% set result = "It's a switch!" if is_switch('switch.my_switch')
     else "Not a switch!" -%}
  {{ result }}
output: "It's a switch!"
{% endexample %}

大声读出来就是：“定义一个宏，判断实体 ID 是否以 `switch.` 开头，然后把它变成函数，再在 `if` 中使用该函数”。这种模式让你能够构建自己的小型实用函数库，它们会返回真正的值。

## 何时使用自定义模板

在以下情况下可以使用 `custom_templates` 文件夹：

- 你有一段格式化代码片段，在通知、仪表盘或模板实体中反复使用。
- 你有一个计算（比如复杂的条件检查）出现在许多自动化中。
- 你想要一个自己的辅助宏库，用于完成特定任务。

对于一次性的模板，这样做就大材小用了。直接在需要的地方内联编写模板即可。

## 后续步骤

- 查看[模板函数参考](/home-assistant/template-functions/)，了解现有的过滤器和函数，也许已经有能满足你需求的功能。
- 有关返回值的宏的详细信息，请参阅 [`as_function`](/home-assistant/template-functions/as_function/)。
- 有关模板的概念基础，请参阅[模板语法](/home-assistant/docs/templating/syntax/)和[循环与条件](/home-assistant/docs/templating/loops-and-conditions/)。

{% include template_functions/stuck.md %}
