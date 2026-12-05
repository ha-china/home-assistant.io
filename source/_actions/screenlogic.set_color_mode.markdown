---
title: "设置颜色模式"
action: screenlogic.set_color_mode
domain: screenlogic
description: "为 ScreenLogic 网关上所有支持颜色的灯光设置颜色模式。"
related_actions:
  - screenlogic.start_super_chlorination
  - screenlogic.stop_super_chlorination
---

**Pentair ScreenLogic：设置颜色模式**动作会为连接到 ScreenLogic 网关的每一盏支持颜色的灯光（例如 IntelliBrite 灯）更改颜色模式。您可以将灯光切换为固定颜色、动态灯光秀（如派对或浪漫模式），或控制模式（如保存和恢复颜色）。

这非常适合自动营造氛围，例如在傍晚切换到宁静的颜色，或在客人到来时开启节日灯光秀。

{% include actions/ui_header.md %}

要在自动化或脚本中设置灯光颜色模式：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Pentair ScreenLogic：设置颜色模式**。
6. 选择您的网关对应的**配置条目**以及要设置的**颜色模式**。
7. 选择**保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Config entry:
  description: 要设置颜色模式的 ScreenLogic 网关。
  required: true
Color mode:
  description: 要设置的颜色模式。请参阅下方的颜色模式列表。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `screenlogic.set_color_mode`。一个基本示例如下：

{% example %}
action: |
  action: screenlogic.set_color_mode
  data:
    config_entry: YOUR_CONFIG_ENTRY_ID
    color_mode: romance
{% endexample %}

这会将所有支持颜色的灯光设置为 `romance` 颜色模式。

### YAML 中的选项

{% options_yaml %}
config_entry:
  description: >
    要设置颜色模式的 ScreenLogic 网关。
  required: true
  type: string
color_mode:
  description: >
    要设置的颜色模式。请参阅下方的颜色模式列表。
  required: true
  type: string
{% endoptions_yaml %}

## 颜色模式

`color_mode` 值接受以下选项之一：

- `all_off`：关闭所有灯光回路。
- `all_on`：以各自上次的模式打开所有灯光回路。
- `color_set`：将灯光回路设置为泳池控制器中配置的预设颜色。
- `color_sync`：同步所有 IntelliBrite、SAm、SAL 或 FIBERworks 变色灯，并使其颜色一致。
- `color_swim`：循环切换白色、品红、蓝色和绿色（模拟 Pentair SAm 变色灯）。
- `party`：快速变色，营造活力与兴奋感。
- `romance`：缓慢的颜色过渡，带来宁静效果。
- `caribbean`：在多种蓝色和绿色之间过渡。
- `american`：富有爱国气息的红、白、蓝过渡。
- `sunset`：橙色、红色和品红色调的戏剧性过渡。
- `royal`：更浓郁、更深沉的色调。
- `save`：保存当前显示的确切颜色。
- `recall`：恢复已保存的颜色。
- `blue`：固定颜色蓝色。
- `green`：固定颜色绿色。
- `red`：固定颜色红色。
- `white`：固定颜色白色。
- `magenta`：固定颜色品红。
- `thumper`：切换 MagicStream 层流水柱上的电磁阀 thumper。
- `next_mode`：循环切换到下一个颜色模式。
- `reset`：重置灯光模式。
- `hold`：保持当前的灯光过渡。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：傍晚切换到宁静的颜色

当傍晚来临时，将泳池灯光设置为缓慢、宁静的灯光秀。

- **触发器**：日落
- **动作**：Pentair ScreenLogic：设置颜色模式

{% details "YAML example for an evening color mode" %}

{% example %}
automation: |
  alias: "Evening pool lights"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: screenlogic.set_color_mode
      data:
        config_entry: YOUR_CONFIG_ENTRY_ID
        color_mode: romance
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
