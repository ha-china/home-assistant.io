---
title: "开始灯光渐变"
action: upb.light_fade_start
domain: upb
description: "开始将 UPB 灯光向上或向下渐变至目标亮度。"
related_actions:
  - upb.light_fade_stop
  - upb.light_blink
---

使用此动作可以让 UPB 灯光从当前亮度开始向上或向下渐变至目标亮度。不支持调光的灯光会忽略渐变。

{% include actions/ui_header.md %}

要在自动化或脚本中启动灯光渐变：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您的 UPB 灯光。
6. 在该目标显示的动作中，在 **Universal Powerline Bus (UPB)** 下，选择 **Start light fade**。
7. 输入目标亮度和速率，然后选择 **Save**。

### UI 中的选项

{% options_ui %}
Brightness:
  description: 目标亮度，其中 0 表示关闭灯光，1 为最低亮度，255 为最高亮度。请设置 Brightness 或 Brightness percentage 之一，不要同时设置两者。
  required: false
Brightness percentage:
  description: 以百分比表示的目标亮度，其中 0 表示关闭灯光，1 为最低亮度，100 为最高亮度。请设置 Brightness 或 Brightness percentage 之一，不要同时设置两者。
  required: false
Rate:
  description: 灯光过渡到新亮度所需的时间（以秒为单位）。UPB 系统会将其四舍五入到最接近的受支持时间。有关如何解释此值，请参见[速率过渡时间](/home-assistant/integrations/upb/#rate-transition-time)。值为 -1 时使用设备默认速率。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `upb.light_fade_start`。一个基本示例如下：

{% example %}
action: |
  action: upb.light_fade_start
  target:
    entity_id: light.kitchen
  data:
    brightness_pct: 75
    rate: 10
{% endexample %}

### YAML 中的选项

{% options_yaml %}
brightness:
  description: >
    目标亮度，其中 0 表示关闭灯光，1 为最低亮度，255 为最高亮度。
    请设置 `brightness` 或 `brightness_pct` 之一，不要同时设置两者。
  required: false
  type: integer
brightness_pct:
  description: >
    以百分比表示的目标亮度，其中 0 表示关闭灯光，1 为最低亮度，
    100 为最高亮度。请设置 `brightness` 或 `brightness_pct` 之一，
    不要同时设置两者。
  required: false
  type: float
rate:
  description: >
    灯光过渡到新亮度所需的时间（以秒为单位）。UPB 系统会将其四舍五入到
    最接近的受支持时间。有关如何解释此值，请参见
    [速率过渡时间](/home-assistant/integrations/upb/#rate-transition-time)。
    值为 -1 时使用设备默认速率。
  required: false
  type: float
  default: -1
{% endoptions_yaml %}

{% include actions/targets.md domain="light" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
