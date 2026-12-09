---
description: 有关如何在 Home Assistant 中集成 Google Weather 的说明。
ha_release: 2025.12
ha_domain: google_weather
---

此{% term integration %}使用 [Google Weather](https://developers.google.com/maps/documentation/weather) 作为您所在位置天气数据的来源。

## 前提条件

您需要一个 API 密钥。请按照 [Google 开发者文档](https://developers.google.com/maps/documentation/weather/get-api-key)中的说明创建 API 密钥。

{% note %}
有关定价，请参阅 [Google 开发者文档中的计费部分](https://developers.google.com/maps/documentation/weather/usage-and-billing)。

只要每月请求量不超过 10,000 次，即可免费使用。
{% endnote %}

{% include integrations/config_flow.md %}

{% include integrations/actions.md %}

## Google Weather 自动化示例

当有东西对预报数据做出响应时，预报数据才最有用。以下是一些帮助您入门的想法。有关这些示例所使用动作的完整演练，请参阅[获取分钟级预报](/home-assistant/actions/google_weather.get_minute_forecast/)。

{% include docs/paste_yaml_tip.md %}

### 自动化：在下雨前获得提醒

每 15 分钟检查一次降水临近预报，当预计未来半小时内将开始降水时发送通知。如果降水已经在下，则保持安静，因此您只会在雨开始前收到提醒。由于它每 15 分钟检查一次并展望未来 30 分钟，通常会对同一场雨通知您两次：第一次是提前提醒，第二次则更接近降雨开始时间。按此频率，该自动化每月会增加约 2,900 次调用，配置一个位置时可以承受，但两个位置则不行。

- **触发器**：时间模式，每 15 分钟
- **动作**：Google Weather：获取分钟级预报
  - **目标**：Home（`weather.home`）
  - **响应变量**：`nowcast`
- **条件**：模板，当前没有降水且下一次降水将在 30 分钟内开始
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

### 自动化：雨要来了时跳过洒水器

在晚间浇水运行之前，检查临近预报，仅当未来 6 小时内预计降雨量少于 1 毫米时才开启洒水器。

- **触发器**：时间，19:00:00
- **动作**：Google Weather：获取分钟级预报
  - **目标**：Home（`weather.home`）
  - **响应变量**：`nowcast`
- **条件**：模板，预计总降雨量少于 1 毫米
- **动作**：开启开关
  - **目标**：洒水器

## 数据更新

此集成会获取：

- 每 15 分钟获取一次当前天气状况
- 每 1 小时获取一次未来 10 天的每日天气预报
- 每 1 小时获取一次未来 24 小时的逐小时天气预报

这相当于每月 4,464 次请求，也就是说您最多可以配置 2 个位置，同时仍保持在 10,000 次免费使用额度之内。

`weather.get_forecasts` 动作使用缓存的预报数据，不会向 Google 发出任何额外的 API 调用。您可以放心地在模板或自动化中使用此动作，而不会影响您的配额使用。

`google_weather.get_minute_forecast` 动作的工作方式不同：它不使用缓存，每次调用都会向 Google 发送一个计入配额的新请求。配置一个位置时，10,000 次免费月度请求中约有 5,500 次可供它使用，大约相当于每 8 分钟调用一次。请在您自己控制的时间表上调用它，例如时间模式，而不要从会自行重新渲染的模板中调用。


## 已知限制

- 在日本和韩国，Google Weather 仅提供每日和逐小时预报（不支持每日两次的预报和 `google_weather.get_minute_forecast` 动作），并且不报告阵风速度、云量、能见度、炎热指数、风寒指数、雷暴概率和每日体感温度。
- Google 将 `google_weather.get_minute_forecast` 动作所使用的降水临近预报作为一项实验性、正式发布前的功能提供。其时间段的长度取决于所在位置，为 2 分钟或 15 分钟，并且它在您所在地区的可用性可能会发生变化。


## 故障排除

- 在提交 issue 之前，请先[启用调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)并附上日志。


## 移除集成

{% include integrations/remove_device_service.md %}
