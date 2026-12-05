---
title: 更新 Audyssey
action: denonavr.update_audyssey
domain: denonavr
description: "更新 Denon AVR 接收机上的 Audyssey 设置。"
related_actions:
  - denonavr.get_command
  - denonavr.set_dynamic_eq
---

使用此动作更新 Denon AVR 接收机上的 Audyssey 设置。

{% include actions/ui_header.md %}

要从自动化或脚本中更新 Audyssey 设置：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要更新的 Denon AVR 媒体播放器。
6. 在该目标显示的动作中，在 **Denon AVR 网络接收机** 下，选择 **更新 Audyssey**。
7. 选择 **保存**。

### 用户界面中的选项

此动作在用户界面中没有额外选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `denonavr.update_audyssey`。一个基本示例如下：

{% example %}
action: |
  action: denonavr.update_audyssey
  target:
    entity_id: media_player.marantz
{% endexample %}

这会更新目标接收机上的 Audyssey 设置。

### YAML 中的选项

此动作在 YAML 中没有额外选项。

## 了解更多

- 在某些接收机上，更新 Audyssey 设置可能需要长达 10 秒。

{% include actions/targets.md domain="media_player" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
