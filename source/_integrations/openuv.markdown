---
description: 如何在 Home Assistant 中集成 OpenUV 的说明。
ha_release: 0.76
ha_domain: openuv
---

**OpenUV** {% term integration %} 集成显示来自 [openuv.io](https://www.openuv.io/) 的紫外线（UV）和臭氧数据。

{% warning %}
本文档中的指南仅为估算值，旨在帮助做出明智的决策。它们不能替代受过专业训练的医疗人员的分析、建议或诊断。
{% endwarning %}

## 生成 API 密钥

要生成 API 密钥，请登录 [OpenUV 网站](https://www.openuv.io/)。

{% include integrations/config_flow.md %}

## 传感器

| 名称                           | 类型          | 值                                                                                                                       |
| ------------------------------ | ------------- | --------------------------------------------------------------------------------------------------------------------------- |
| 当前臭氧水平            | 传感器        | 臭氧水平（单位：du，多布森单位）                                                                                            |
| 当前紫外线指数               | 传感器        | 紫外线指数（数值）                                                                                                  |
| 当前紫外线水平               | 传感器        | 紫外线水平（文字形式）                                                                                                       |
| 最大紫外线指数                   | 传感器        | 当天最大紫外线指数（太阳正午时）                                                                                    |
| 防护窗口              | 二元传感器 | 是否应使用防晒保护                                                                                  |
| 皮肤类型 1 安全暴露时间 | 传感器        | [Fitzpatrick 皮肤类型 1](https://en.wikipedia.org/wiki/Fitzpatrick_scale) 在无防护情况下可暴露在阳光下的时间 |
| 皮肤类型 2 安全暴露时间 | 传感器        | [Fitzpatrick 皮肤类型 2](https://en.wikipedia.org/wiki/Fitzpatrick_scale) 在无防护情况下可暴露在阳光下的时间 |
| 皮肤类型 3 安全暴露时间 | 传感器        | [Fitzpatrick 皮肤类型 3](https://en.wikipedia.org/wiki/Fitzpatrick_scale) 在无防护情况下可暴露在阳光下的时间 |
| 皮肤类型 4 安全暴露时间 | 传感器        | [Fitzpatrick 皮肤类型 4](https://en.wikipedia.org/wiki/Fitzpatrick_scale) 在无防护情况下可暴露在阳光下的时间 |
| 皮肤类型 5 安全暴露时间 | 传感器        | [Fitzpatrick 皮肤类型 5](https://en.wikipedia.org/wiki/Fitzpatrick_scale) 在无防护情况下可暴露在阳光下的时间 |
| 皮肤类型 6 安全暴露时间 | 传感器        | [Fitzpatrick 皮肤类型 6](https://en.wikipedia.org/wiki/Fitzpatrick_scale) 在无防护情况下可暴露在阳光下的时间 |

## 更新数据

{% important %}
OpenUV _不会_ 自动更新其实体的数据！用户必须通过 `homeassistant.update_entity` 动作手动更新数据。
{% endimportant %}

自 2019 年 2 月 1 日起，“Limited” 套餐（新用户默认获得的套餐）每天限制 50 次 API 请求。由于不同的 API 套餐和位置会有不同的需求，OpenUV 集成在初次加载后不会自动查询 API 获取新数据。要请求新数据，应使用 `homeassistant.update_entity` 动作。

请注意，对于紫外线和臭氧数据，选择以下任意一项：

- 当前臭氧水平
- 当前紫外线指数
- 当前紫外线水平
- 最大紫外线指数
- 皮肤类型 1 安全暴露时间
- 皮肤类型 2 安全暴露时间
- 皮肤类型 3 安全暴露时间
- 皮肤类型 4 安全暴露时间
- 皮肤类型 5 安全暴露时间
- 皮肤类型 6 安全暴露时间

...作为 `homeassistant.update_entity` 动作的目标，将会更新 _所有_ 这些实体的数据。

为防止可能的 API 调用浪费，所有引用 OpenUV 实体的 `homeassistant.update_entity` 调用都被限速，两次调用之间至少间隔 15 分钟。

### 防护窗口

当应使用防晒保护时，防护窗口二元传感器将处于 `on` 状态。

默认情况下，只要紫外线指数高于 3.5 就会出现这种情况。此行为可以通过 UI 中的配置条目选项进行配置。提供了两个参数：

- `Starting UV index for the protection window`：当超过该紫外线指数时，表示应采取防护措施
- `Ending UV index for the protection window`：当超过该紫外线指数时，表示不再需要防护措施

## 更新数据的示例

在太阳位于地平线上方至少 10 度时，每 20 分钟更新一次紫外线指数数据：

```yaml
automation:
  - alias: "Update OpenUV"
    triggers:
      - trigger: time_pattern
        minutes: "/20"
    conditions:
      - condition: numeric_state
        entity_id: sun.sun
        value_template: "{{ state.attributes.elevation }}"
        above: 10
    actions:
      - action: homeassistant.update_entity
        target:
          entity_id: sensor.LATITUDE_LONGITUDE_current_uv_index
```

每天 12:00 更新一次防护窗口：

```yaml
automation:
  - alias: "Update OpenUV"
    triggers:
      - trigger: time
        at: "12:00:00"
    actions:
      - action: homeassistant.update_entity
        target:
          entity_id: binary_sensor.LATITUDE_LONGITUDE_protection_window
```

如需一个将更新限制在白天时段的可复用计划，请使用以下蓝图。它支持 15、30、45 或 60 分钟的刷新间隔，并允许在日落后不久进行最后一次刷新。

{% blueprint_example blueprint="openuv/daylight_refresh.yaml" %}

## API 密钥过期与重新认证

在 OpenUV 中，`HTTP 403` 响应表示以下两种情况之一：

1. 无效的 API 密钥
2. API 密钥已达到每日/每月限额

遗憾的是，集成无法从 OpenUV 提供的 API 数据中判断具体是哪种情况。因此，采用以下策略：

1. 任何 `HTTP 403` 响应都会创建一条持久通知，要求您重新认证 OpenUV 集成。
2. 如果是超出 API 调用限额的情况，一旦 `homeassistant.update_entity` 动作再次成功，现有的重新认证通知将自动被移除。

如果您收到重新认证通知，并且确定您的密钥只是达到了每日调用限额，则可以放心地忽略它。
