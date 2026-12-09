---
title: "0.15：不再分叉的 Open Z-Wave、模板化服务调用、扩展的场景支持以及符合 PEP257 规范。"
description: "Home Assistant 0.15 已经发布。"
date: 2016-03-12 10:55:00 -0800
date_formatted: "March 12, 2016"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
---

两周过去了，所以 0.15 来了！我们一直非常注重质量，确保系统更加稳定可靠。我通常会在发布说明中重点介绍一个很酷的功能，但这次发布有 4 个令人兴奋的公告！

 - [@fabaff] 已将代码库升级为遵循 PEP257 文档标准。
 - [@partofthething] 已让我们迁移为使用主要的 Python Open Z-Wave 库，而不再使用我们分叉的版本。
 - 为了让我们的自动化更加强大，[@persandstrom] 添加了使用模板动态创建服务调用的选项。这适用于自动化、Alexa、通用媒体播放器、模板开关。[了解更多。][services]
 - [@MartinHjelmare] 已升级我们的场景支持，现在支持所有内置服务和组件。

除了错误修复之外，本次发布还带来：

<img src='/home-assistant/images/supported_brands/hunter-douglas-powerview.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' />

 - 场景：转换为基于平台的组件（[@sander76]）
 - 场景：现在支持 [Hunter Douglas Powerview]（[@sander76]）
 - 锁：添加了 [MQTT] 平台（[@fabaff]）
 - 设备追踪器：[OwnTracks] 将允许过滤不准确的 GPS 位置（[@HydrelioxGitHub]）
 - 二元传感器：现在支持 Wemo Motion（[@pavoni]、[@ryanlaux]）

{% raw %}

```yaml
# Example using templates for service and data in service call.
# Works for automation, Alexa, universal media player, template switch.
automation:
  - trigger:
      - platform: state
        entity_id: switch.bathroom
    action:
      service: >
        {% if is_state('switch.bathroom', 'on') %}
          switch.turn_on
        {% else %}
          switch.turn_off
        {% endif %}
      target:
        entity_id: switch.{{ states('input_select.is') }}
```

{% endraw %}

### 向后不兼容的变更

 - 媒体播放器：调用服务 play_media 的属性已重命名为
`media_content_type` 和 `media_content_id`，以与相应的媒体
播放器状态属性相匹配。此更改会影响自动化、脚本和场景。

[services]: /docs/scripts/service-calls/#use-templates-to-decide-which-service-to-call
[Hunter Douglas Powerview]: /integrations/hunterdouglas_powerview
[MQTT]: /integrations/lock.mqtt/
[OwnTracks]: /integrations/owntracks
[Wemo Motion]: /integrations/wemo
[@fabaff]: https://github.com/fabaff
[@partofthething]: https://github.com/partofthething
[@persandstrom]: https://github.com/persandstrom
[@fabaff]: https://github.com/fabaff
[@persandstrom]: https://github.com/persandstrom
[@PartOfTheThing]: https://github.com/PartOfTheThing
[@sander76]: https://github.com/sander76
[@sander76]: https://github.com/sander76
[@fabaff]: https://github.com/fabaff
[@HydrelioxGitHub]: https://github.com/HydrelioxGitHub
[@MartinHjelmare]: https://github.com/MartinHjelmare
[@pavoni]: https://github.com/pavoni
[@ryanlaux]: https://github.com/ryanlaux
