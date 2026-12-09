---
description: 有关如何在 Home Assistant 中集成 Google Health 的说明。
ha_release: 2026.8
ha_domain: google_health
api: Google Health API
api_link: https://console.cloud.google.com/apis/library/health.googleapis.com
related:
  - url: https://developers.google.com/health
    title: Google Health API
  - url: https://console.cloud.google.com/apis/library/health.googleapis.com
    title: Google Cloud 控制台
---

**Google Health** {% term integration %} 集成允许您将来自 Google Health 的健康和健身数据（包括 Fitbit、Pixel Watch 以及连接到您 Google 账户的其他设备）公开给 Home Assistant。

## 前提条件

{% important %}
如果您的 Google 账户已加入[高级保护计划](https://support.google.com/accounts/answer/7539956)，则无法使用下述设置流程。高级保护会阻止未经验证的应用访问敏感账户数据，包括您的 Google Health 数据。发布您的 OAuth 应用并不能使其通过验证。
{% endimportant %}

您需要配置开发者凭据，以允许 Home Assistant 访问您的 Google 账户。这些凭据与 [Google Photos](/home-assistant/integrations/google_photos)、[Nest](/home-assistant/integrations/nest)、[Google Tasks](/home-assistant/integrations/google_tasks) 和 [Google Mail](/home-assistant/integrations/google_mail) 所使用的凭据相同。

{% include integrations/google_client_secret.md %}

{% include integrations/config_flow.md %}

接下来，集成设置会指导您输入[应用凭据](/home-assistant/integrations/application_credentials/)（OAuth 客户端 ID 和客户端密钥），并授权 Home Assistant 访问您的 Google Health 数据。

{% details "OAuth 和授权步骤" %}

1. 继续执行选择您要授权的 Google 账户的步骤。
2. 系统会要求您授予访问 Google Health 账户中特定数据的权限。集成会根据您授予的权限动态调整：
    - **个人资料**（必需）：允许 Home Assistant 验证您的账户身份。
    - **活动和健身**（可选）：授予此权限范围会创建步数、距离、海拔、活动消耗卡路里、总消耗卡路里、爬楼层数、按强度划分的活动分钟数、活动区间分钟数以及久坐时间的传感器。
    - **健康指标和测量**（可选）：授予此权限范围会创建体重、身高、身体质量指数、体脂率、静息心率、心率变异性、血氧饱和度、呼吸频率以及 <abbr title="maximal oxygen consumption">VO2 max</abbr>（最大摄氧量）的传感器。
    - **睡眠数据**（可选）：授予此权限范围会创建睡眠开始和结束时间、各睡眠阶段时长（<abbr title="rapid eye movement">REM</abbr>（快速眼动）、深睡和浅睡）、入睡时长、清醒时长、在床时长、入睡所需时间以及醒来后在床时长的传感器。
    - **营养和水分**（可选）：授予此权限范围会创建水分摄入、摄入卡路里、宏量营养素（总脂肪、总碳水化合物和蛋白质）、膳食纤维、糖、钠以及来自脂肪的卡路里的传感器。
    - **配对设备**（可选）：授予此权限范围会为您配对的可穿戴设备或其他设备创建电池电量和上次同步时间的诊断传感器。
3. 您可能会看到一条消息，提示该应用尚未通过验证。确认此消息以继续。
4. 现在您可以看到您授权 Home Assistant 访问的内容详情，底部有相关选项。选择**继续**。
5. 页面此时会显示**将账户链接到 Home Assistant？**，并注明**您的实例 URL**。如果不正确，请参阅 [My Home Assistant](/home-assistant/integrations/my)。如果一切正常，请选择**链接账户**。
6. 您可以关闭窗口并返回 Home Assistant，此时您应该会看到**成功！**消息。

{% enddetails %}

## 支持的功能

**Google Health** 集成提供以下实体：

### 传感器

**活动传感器**

*适用于授予了“活动和健身”权限范围的账户。*

- **活动消耗卡路里**：每日活动消耗的能量。
- **活动区间分钟数**：所有心率区间的每日活动区间分钟数总和。
- **心肺活动区间分钟数**（[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)）：在心肺心率区间获得的每日活动区间分钟数。
- **距离**：每日距离。
- **海拔**：每日净海拔变化。
- **燃脂活动区间分钟数**（默认禁用）：在燃脂心率区间获得的每日活动区间分钟数。
- **爬楼层数**：每日爬升的楼层数。
- **轻度活动**：每日轻度活动的时长。
- **中等强度活动**：每日中等强度活动的时长。
- **峰值活动区间分钟数**（默认禁用）：在峰值心率区间获得的每日活动区间分钟数。
- **久坐时间**（默认禁用）：每日久坐的时长。
- **步数**：每日步数。
- **总消耗卡路里**：每日消耗的总卡路里。
- **高强度活动**：每日高强度活动的时长。

**身体传感器**

*适用于授予了“健康指标和测量”权限范围的账户。*

- **体脂率**：体脂百分比。
- **身体质量指数**（[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)）：根据体重和身高计算的身体质量指数。
- **心率变异性**：每日平均心率变异性。
- **身高**（默认禁用）：身体身高。
- **血氧饱和度**：每日平均血氧饱和度百分比。
- **呼吸频率**：每日每分钟呼吸次数。
- **静息心率**：每日静息心率。
- **VO2 max**（默认禁用）：每日 <abbr title="maximal oxygen consumption">VO2 max</abbr>（最大摄氧量）。
- **体重**：身体体重。

**睡眠传感器**

*适用于授予了“睡眠数据”权限范围的账户。*

- **深睡时长**：睡眠期间处于深睡状态的时长。
- **浅睡时长**：睡眠期间处于浅睡状态的时长。
- **REM 睡眠时长**：睡眠期间处于 <abbr title="rapid eye movement">REM</abbr>（快速眼动）睡眠的时长。
- **睡眠结束时间**：睡眠周期结束的时间戳。
- **睡眠开始时间**：睡眠周期开始的时间戳。
- **入睡时长**：睡眠期间处于睡眠状态的时长。
- **清醒时长**：睡眠期间处于清醒状态的时长。
- **在床时长**：睡眠期间在床上的总时长。
- **入睡所需时间**：入睡所花费的时间。
- **醒来后在床时长**：醒来后在床上停留的时长。

**营养传感器**

*适用于授予了“营养和水分”权限范围的账户。*

- **摄入卡路里**：每日摄入的能量。
- **来自脂肪的卡路里**（[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)）：每日从脂肪摄入的能量。
- **膳食纤维**（默认禁用）：每日摄入的膳食纤维。
- **水分摄入**：每日摄入的液体量。
- **蛋白质**：每日摄入的蛋白质。
- **钠**（默认禁用）：每日摄入的钠。
- **糖**（默认禁用）：每日摄入的糖。
- **总碳水化合物**：每日摄入的总碳水化合物。
- **总脂肪**：每日摄入的总脂肪。

**配对设备传感器**

*适用于授予了“配对设备”权限范围的账户。*

- **电池电量** *（诊断）*：配对的健身追踪器或智能手表的电池百分比。
- **上次同步时间** *（诊断）*：配对的健身追踪器或智能手表上次向 Google Health 同步数据的时间戳。

## Google Health 自动化示例

此集成的真正强大之处在于根据您的健康指标自动化您的家庭环境或通知。以下是一些帮助您入门的思路。

{% include docs/paste_yaml_tip.md %}

### 自动化：步数目标提醒

如果您未达到每日步数目标，则在晚上发送通知。

- **触发器**：时间：20:00（晚上 8:00）
- **条件**：数值状态：步数传感器低于您的目标（例如 10,000 步）
- **动作**：向您的手机发送通知

{% details "步数目标提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Reminder to meet daily step goal"
  triggers:
    - trigger: time
      at: "20:00:00"
  conditions:
    - condition: numeric_state
      entity_id: sensor.google_health_steps
      below: 10000
  actions:
    - action: notify.mobile_app_your_phone
      data:
        message: >
          You have only completed
          {{ states('sensor.google_health_steps') }} steps today.
          Time for a short walk!
{% endexample %}

{% enddetails %}

### 自动化：静息心率警报

如果您的每日静息心率超过某个阈值（例如 80 bpm），则向您发送通知，这可能表明疲劳或压力。

- **触发器**：状态改变：静息心率传感器状态发生变化
- **条件**：数值状态：静息心率高于 80 bpm
- **动作**：发送通知

{% details "静息心率警报的 YAML 示例" %}

{% example %}
automation: |
  alias: "Alert on high resting heart rate"
  triggers:
    - trigger: state
      entity_id: sensor.google_health_resting_heart_rate
  conditions:
    - condition: numeric_state
      entity_id: sensor.google_health_resting_heart_rate
      above: 80
  actions:
    - action: notify.mobile_app_your_phone
      data:
        message: >
          Your resting heart rate is higher than usual at
          {{ states('sensor.google_health_resting_heart_rate') }}
          bpm. Make sure to rest!
{% endexample %}

{% enddetails %}

## 数据更新

集成会根据数据类型以不同的间隔更新传感器：

- 活动传感器（活动消耗卡路里、活动区间分钟数、心肺活动区间分钟数、距离、海拔、燃脂活动区间分钟数、爬楼层数、轻度活动、中等强度活动、峰值活动区间分钟数、久坐时间、步数、总消耗卡路里、高强度活动）每 15 分钟更新一次。
- 营养传感器（摄入卡路里、来自脂肪的卡路里、膳食纤维、水分摄入、蛋白质、钠、糖、总碳水化合物、总脂肪）每 15 分钟更新一次。
- 睡眠传感器（深睡时长、浅睡时长、REM 睡眠时长、睡眠结束时间、睡眠开始时间、入睡时长、清醒时长、在床时长、入睡所需时间、醒来后在床时长）每小时更新一次。
- 身体传感器（体脂率、身体质量指数、心率变异性、身高、血氧饱和度、呼吸频率、静息心率、VO2 max、体重）每小时更新一次。
- 配对设备传感器（电池电量、上次同步时间）每小时更新一次。

## 已知限制

- **轮询频率**：数据会定期从 Google Health API 获取（活动和营养数据每 15 分钟一次；睡眠数据、身体测量和配对设备每小时一次）。不支持实时事件流。
- **设备同步延迟**：Home Assistant 中显示的数据取决于您的健身追踪器、智能手表或移动应用何时将其数据同步到 Google Health 云端服务器。
- **依赖权限范围的实体**：实体是根据初始 OAuth 授权期间授予的权限范围动态创建的。如果未选择某个特定权限范围，则不会创建该类别的实体。
- **每日汇总**：活动和睡眠传感器反映的是当前日历日的累计每日总量或汇总指标。

## 故障排除

{% details "配置损坏或不正确" %}

### 症状：集成未按预期工作

Google Health 集成在设置时使用了错误的配置，例如错误的客户端 ID 或客户端密钥，因此无法按预期工作。

#### 描述

Home Assistant 会将您在初始设置期间输入的凭据存储为应用凭据。重新设置集成时会复用这些已存储的凭据，因此错误的配置会一直存在，直到您将其删除。

#### 解决方法

1. 在[应用凭据](/home-assistant/integrations/application_credentials/)用户界面中删除这些凭据。
2. 重新设置集成。

{% enddetails %}

{% details "授权后连接失败" %}

### 症状：Home Assistant 返回错误

授权似乎已成功，但 Home Assistant 返回连接错误。

#### 描述

在您授权访问后，Home Assistant 会使用您的 Google 账户个人资料来验证您的身份，并检查该账户是否已关联到 Google Health。如果其中任一步骤失败，则无法完成设置。

#### 解决方法

- 确认您已授予所需的**个人资料**权限。Home Assistant 需要个人资料权限范围来验证您的账户身份并设置集成。
- 确认您选择了正确的 Google 账户，并且该账户已在 Google Health 中设置。如果该账户未关联到 Google Health，Home Assistant 日志中会显示消息 `The account is not linked to Google Health`。

{% enddetails %}

{% details "需要频繁重新认证" %}

### 症状：集成每隔几天就要求重新认证

您可能会被要求比预期更频繁地重新认证，例如每 7 天一次。

#### 描述

这意味着 OAuth 同意屏幕配置有误，或者您的身份验证令牌因其他原因被 Google 撤销。您还可能在日志中看到错误消息 `invalid_grant: Token has been expired or revoked`。

#### 解决方法

- 最可能的原因是 **OAuth 同意屏幕**默认设置为**测试**，这会使令牌在 7 天后过期。
- 访问 Google Cloud OAuth [受众](https://console.cloud.google.com/auth/audience)页面，将**发布状态**设置为**正式发布**，然后在 Home Assistant 中再次重新授权该集成以获取新令牌。
- 在 OAuth **品牌信息**页面上将**应用徽标**留空，因为上传徽标会触发 Google 的验证流程。
- 有关令牌可能过期的其他原因，请参阅 [Google Identity: Refresh token expiration](https://developers.google.com/identity/protocols/oauth2#expiration)。

{% enddetails %}

{% details "步数低于 Google Health 应用中的步数" %}

### 症状：步数总数不匹配

即使您的设备已同步且集成已更新，Home Assistant 中的步数仍低于 Google Health 应用中的总数。

#### 描述

Home Assistant 显示的是 Google Health API 返回的每日步数总数。Google [已确认 2026 年 7 月有关 API 与应用之间存在差异的报告](https://support.google.com/googlehealth/thread/450893169/?hl=en&msgid=451074221)。在 [2026 年 11 月的更新](https://support.google.com/googlehealth/thread/476210586/?hl=en&msgid=476625119)中，Google 确认正在努力解决这些不一致问题。

截至 2026 年 11 月 10 日，此问题尚无已确认的修复方案或 Home Assistant 变通方法。更频繁地刷新 Home Assistant 也无法恢复 Google API 响应中遗漏的步数。请关注所链接的 Google 讨论以获取更新。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
