---
description: 关于如何将 Google Maps 出行时间添加到 Home Assistant 的说明。
ha_release: 0.19
ha_domain: google_travel_time
---

**Google Maps Travel Time** {% term integration %} 集成（integration）可提供来自 [Google Maps Routes API](https://developers.google.com/maps/documentation/routes/overview) 的出行时间。

## 设置

您需要按照[此处](https://developers.google.com/maps/documentation/routes/get-api-key-v2)的说明注册 API 密钥。您只需启用 Routes API。

Google 要求启用结算功能（并加载有效的信用卡）才能访问 Google Maps API。

默认情况下，该集成会请求考虑路况的路线规划，这会触发使用 Compute Routes Pro SKU（每月 5,000 次免费请求）。传感器每 10 分钟更新一次出行时间，每天大约调用 144 次。请注意，按照此频率，使用超过 1 个传感器将超出免费额度。由于无法降低更新频率，如果您需要更频繁的数据更新，请考虑触发按需更新（参见下方的自动化示例）。

该集成还支持不考虑实时路况的路线规划。这些请求按 Compute Routes Essentials 计费，每月提供 10,000 次免费请求。要对某个传感器使用此选项，请前往 {% my integrations title="**Settings** > **Devices & services**" %}，选择 **Google Maps Travel Time** 集成，选择 **Configure**，并将 **Travel routing preference** 设置为 **Traffic-unaware**。对于动作（action）调用，请在 [Get travel times](/home-assistant/actions/google_travel_time.get_travel_times/) 动作中设置 **Travel routing preference**。

可以为 API 设置配额以限制成本。将“每日配额”设置为不超过 161 以避免超出 Pro 的免费额度，如果仅使用 Essentials 则可设置为 322。有关如何配置配额的详细信息，请参见[此处](https://developers.google.com/maps/documentation/routes/report-monitor#quotas)。

{% include integrations/config_flow.md %}

注意：

- 起点和目的地可以是地址，也可以是位置的 GPS 坐标（GPS 坐标必须用逗号分隔）。您也可以输入一个在其状态（state）中提供此信息的实体（entity）ID、一个带有纬度和经度属性的实体 ID，或地理区域（zone）的友好名称（区分大小写）。
- 当选择 **Traffic-aware** 或 **Traffic-unaware** 作为 **Travel routing preference** 时，不得指定 **Traffic model**。

{% include integrations/actions.md %}

## 动态配置

可以设置跟踪 `device_tracker`、`zone`、`sensor` 和 `person` 类型的实体。如果将一个实体放在起点或目的地，那么每当平台每 5 分钟更新时，它都会使用该实体的最新位置。

### 示例

#### 跟踪实体到实体

Origin: device_tracker.mobile_phone
Destination: zone.home

#### 跟踪实体到地理区域友好名称（例如 "Eddies House"）

Origin: zone.home
Destination: Eddies House

## 实体跟踪

- **device_tracker**
  - 如果状态是一个地理区域，则将使用该地理区域的位置
  - 如果状态不是地理区域，则会查找经度和纬度属性
- **zone**
  - 使用经度和纬度属性
  - 也可以仅通过属性中找到的地理区域友好名称来引用。
- **sensor**
  - 如果状态是地理区域或地理区域友好名称，则将使用该地理区域的位置
  - 所有其他状态将直接传递给 Google API
    - 这包括*配置变量*中列出的所有有效位置

## 使用自动化按需更新传感器

使用自动轮询可能导致调用次数超出您的 API 限制，尤其是在使用同一个 API 密钥跟踪多个出行时间时。要使用更精细的轮询，请禁用自动轮询。

您可以使用 `homeassistant.update_entity` 动作按需更新传感器。例如，如果您想在每个工作日早上每 2 分钟更新一次 `sensor.morning_commute`，可以使用以下自动化：

```yaml
- alias: "Commute - Update morning commute sensor"
  initial_state: "on"
  triggers:
    - trigger: time_pattern
      minutes: "/2"
  conditions:
    - condition: time
      after: "08:00:00"
      before: "11:00:00"
    - condition: time
      weekday:
        - mon
        - tue
        - wed
        - thu
        - fri
  actions:
    - action: homeassistant.update_entity
      target:
        entity_id: sensor.morning_commute
```

有关如何定义自定义轮询间隔的更详细步骤，请按照以下步骤操作。

### 定义自定义轮询间隔

{% include common-tasks/define_custom_polling.md %}
