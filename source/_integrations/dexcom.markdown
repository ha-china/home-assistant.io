---
description: 将您的 Dexcom CGM 数据集成到 Home Assistant 的说明。
ha_release: 0.113
ha_domain: dexcom
---

**Dexcom** {% term integration %} 允许您在 Home Assistant 中查看来自 [Dexcom](https://www.dexcom.com/) 的 CGM 数据。

## 先决条件

您需要在 Dexcom [G6](https://provider.dexcom.com/education-research/cgm-education-use/videos/setting-dexcom-share-and-follow) 或 [G7](https://www.dexcom.com/faqs/how-do-i-share-my-dexcom-g7-glucose-data-with-followers) 应用中设置 Dexcom Share 功能，才能使用此集成。启用 Dexcom Share 服务需要至少设置一名关注者。该集成将使用 Dexcom 用户的凭据，而不是关注者的凭据。如果您想访问受抚养人的数据，请使用受抚养人自己的凭据。当您使用父母或管理者账户登录时，Home Assistant 无法选择受抚养人资料。

{% include integrations/config_flow.md %}

{% configuration_basic %}
用户名:
    description: "用户名、电子邮件地址或电话号码。电话号码格式为 `+`、您的国家/地区代码，然后是您的电话号码。"
区域:
    description: "Dexcom Share API 端点，可选值为美国、美国以外、日本。"
{% endconfiguration_basic %}

## 故障排除

通过登录您所在地区的 Dexcom 账户管理网站来验证您的 Dexcom 账户凭据：

对于美国用户：[uam1.dexcom.com](uam1.dexcom.com)。
对于美国以外的用户：[uam2.dexcom.com](uam2.dexcom.com)。
对于日本用户：[uam.dexcom.jp](uam.dexcom.jp)。

## 传感器

如果您有正在运行的传感器会话，并且已启用 Dexcom 集成，您应该会看到以下传感器：

- **血糖值**
- **血糖趋势**
- **血糖读数时间**：Dexcom 记录最新读数的时间。

**血糖读数时间** 传感器显示最新读数的采集时间。例如，“3 分钟前”。用它来检查读数的新鲜程度。当您的血糖水平保持不变时，**血糖值** 传感器不会变化，因此其上次更改时间无法告诉您读数有多旧。

如果 Dexcom 在过去 10 分钟内没有读数，例如当发射器超出范围时，传感器会显示为未知。

## 示例自动化

```yaml
- alias: "Overnight low kitchen lights"
  description: "Turn on the lights in the kitchen if my blood sugar drops low overnight"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.dexcom_YOUR_USERNAME_glucose_value
      below: 65
  conditions:
    - condition: time
      after: "22:00:00"
      before: "06:00:00"
  actions:
    - action: light.turn_on
        target:
          entity_id: light.kitchen
```
