---
title: "实体（entity）集成平台选项"
description: "通过 configuration.yaml 为任何集成配置共享的实体选项，例如轮询间隔。"
---

{% important %}
这些选项正在被逐步淘汰，仅适用于单一平台的集成。
{% endimportant %}

一些集成或平台（基于 [entity](https://github.com/home-assistant/home-assistant/blob/dev/homeassistant/helpers/entity.py) 类的那些）允许设置各种额外的选项。

## 实体命名空间

通过设置实体命名空间（entity namespace），所有实体都会以该命名空间作为前缀。这样，`light.bathroom` 可以变成 `light.holiday_house_bathroom`。

```yaml
# Example configuration.yaml entry
light:
  - platform: your_lights
    entity_namespace: holiday_house
```

## 扫描间隔

需要轮询的平台将按照主集成指定的间隔进行轮询。例如，灯会每 30 秒检查一次状态是否发生变化。对于任何被轮询的平台，都可以通过指定 `scan_interval` 配置键来覆盖此扫描间隔。在下面的示例中，我们设置了 `your_lights` 平台，但告诉 Home Assistant 每 10 秒轮询一次设备，而不是默认的 30 秒。

```yaml
# Example configuration.yaml entry to poll your_lights every 10 seconds.
light:
  - platform: your_lights
    scan_interval: 10
```
