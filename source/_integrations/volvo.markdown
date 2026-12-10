---
description: 在 Home Assistant 中设置 Volvo 的说明。
ha_release: 2025.8
ha_domain: volvo
related:
  - url: https://developer.volvocars.com/
    title: Volvo 开发者门户
---

**Volvo** {% term integration %}（集成）用于集成您的 [Volvo](https://www.volvocars.com/) 车辆。

## 使用场景

### 监控车辆的安全和状态

随时关注车门和车窗的状态，并在发生变化时立即收到通知。您可以创建自动化，在需要保养或车门未关时向您发出警报。

### 管理充电和电池

跟踪电池电量状态、预计电动续航里程和当前充电状态。根据电池电量、出发时间或电价自动开始或停止充电，并使用该集成的传感器监控充电进度。

**注意：** 此集成不提供直接开始或停止充电的控制。要实际开始或停止充电，请使用您的充电桩对应的集成。

### 预热座舱和电池

在出行前预热或预调节座舱和电池，以提升舒适度和能效。可以根据您的出发时间安排预热或预调节，或根据室外温度触发。

## 支持的车辆

- 2010 年款及以后的车型。
- 位于欧洲、中东、非洲、美国、加拿大和拉丁美洲地区的车辆。也可以查看[支持国家/地区的完整列表](https://developer.volvocars.com/terms-and-conditions/apis-supported-locations/)。

{% important %}
可用功能取决于车型、年份和所在地区。
{% endimportant %}

## 前提条件

1. 前往 [Volvo 开发者门户](https://developer.volvocars.com/)。
2. 创建一个账户。
3. 进入 [API 应用程序页面](https://developer.volvocars.com/account/#your-api-applications)。
4. 创建一个 **API 应用程序**，并为其取一个有意义的名称。

为避免达到请求限制，请为要添加的**每辆车创建一个 API 应用程序**。每个 API 应用程序每天有最大请求数限制。Volvo 开发者门户中显示的主 API 密钥和次 API 密钥都属于同一个 API 应用程序，并且都计入同一个每日限额。

{% note %}
Home Assistant 将使用 Nabu Casa 提供的账户关联功能与 Volvo 进行身份验证。此服务**免费提供**，不需要 Nabu Casa 订阅，也是使用此集成的首选方式。

如果您禁用了 [Home Assistant Link 集成](/home-assistant/integrations/cloud/)，请阅读“使用自定义应用程序凭据”部分。
{% endnote %}

{% details "Using custom application credentials" icon="mdi:account-key" %}

{% important %}
自定义 Volvo 应用程序凭据的授权期限有限，这意味着您需要在每个期限结束后重新与 Volvo 进行身份验证。
具体时间在开发者门户的[刷新访问令牌](https://developer.volvocars.com/apis/docs/authorisation/)部分有说明。
一旦授权过期，数据更新将停止工作，直到您重新进行身份验证。

为了获得更好的用户体验，建议改用默认的 Nabu Casa 账户关联。
{% endimportant %}

1. 在 Volvo 的 API 应用程序页面上，点击您的 API 应用程序下方的 **Publish** 按钮。
2. 在随后出现的界面中填写所有必填字段。请注意：
   - **Scopes**：确保全部选中（您需要展开各个部分）。
   - **Redirect URI(s)**：添加 `https://my.home-assistant.io/redirect/oauth`。
3. 点击 **View summary** 并**确认**。
4. 从确认页面获取 `client id` 和 `client secret`，并**将它们添加**到您的[应用程序凭据](/home-assistant/integrations/application_credentials)中。

要使其正常工作，您需要配置 [My Home Assistant](https://my.home-assistant.io/)，使其指向您本地的 Home Assistant 实例。有关此功能的更多信息，请查看 [FAQ](https://my.home-assistant.io/faq/)。

{% enddetails %}

{% include integrations/config_flow.md %}

You're redirected to Volvo's sign-in page.

- If the sign-in page shows **Remember me**, select it. This keeps you signed in for up to three months.
- Sign in with the same Volvo account you use with your vehicle.

{% configuration_basic %}
API key:
    description: "输入在前提条件步骤中获取的 API 密钥。"
VIN:
    description: "如果此账户下有多辆车，则可以选择要添加的车辆的车架号（Vehicle Identification Number）。"
{% endconfiguration_basic %}

## 支持的功能

**Volvo** 集成提供以下实体。

### 所有发动机类型

#### 二进制传感器（binary sensor）

- **Brake fluid**：指示制动液液位是否过低。
- **Brake light center**：警告中央刹车灯故障。
- **Brake light left**：警告左侧刹车灯故障。
- **Brake light right**：警告右侧刹车灯故障。
- **Coolant level**：指示发动机冷却液液位是否过低。
- **Daytime running light left**：警告左侧日间行车灯故障。
- **Daytime running light right**：警告右侧日间行车灯故障。
- **Door front left**：检测左前门是打开还是关闭。
- **Door front right**：检测右前门是打开还是关闭。
- **Door rear left**：检测左后门是打开还是关闭。
- **Door rear right**：检测右后门是打开还是关闭。
- **Engine status**：显示发动机当前是否在运转。
- **Fog light front**：警告前雾灯故障。
- **Fog light rear**：警告后雾灯故障。
- **Hazard lights**：警告危险警示灯故障。
- **High beam left**：警告左侧远光灯故障。
- **High beam right**：警告右侧远光灯故障。
- **Hood**：检测发动机盖是打开还是关闭。
- **Low beam left**：警告左侧近光灯故障。
- **Low beam right**：警告右侧近光灯故障。
- **Oil level**：指示机油液位警告和保养需求。
- **Position light front left**：警告左前位置灯故障。
- **Position light front right**：警告右前位置灯故障。
- **Position light rear left**：警告左后位置灯故障。
- **Position light rear right**：警告右后位置灯故障。
- **Registration plate light**：警告车牌灯故障。
- **Reverse lights**：警告倒车灯故障。
- **Service**：指示车辆是否需要保养。
- **Side mark lights**：警告侧标志灯故障。
- **Sunroof**：检测天窗是打开还是关闭。
- **Tailgate**：检测尾门是打开还是关闭。
- **Tank lid**：检测油箱盖是打开还是关闭。
- **Tire front left**：指示左前轮胎压力警告。
- **Tire front right**：指示右前轮胎压力警告。
- **Tire rear left**：指示左后轮胎压力警告。
- **Tire rear right**：指示右后轮胎压力警告。
- **Turn indication front left**：警告左前转向灯故障。
- **Turn indication front right**：警告右前转向灯故障。
- **Turn indication rear left**：警告左后转向灯故障。
- **Turn indication rear right**：警告右后转向灯故障。
- **Washer fluid**：指示玻璃水液位是否过低。
- **Window front left**：检测左前车窗是打开还是关闭。
- **Window front right**：检测右前车窗是打开还是关闭。
- **Window rear left**：检测左后车窗是打开还是关闭。
- **Window rear right**：检测右后车窗是打开还是关闭。

#### 按钮（button）

- **Start climatization**：启动气候控制系统，以预调节车内温度。
- **Stop climatization**：停止气候控制系统。
- **Flash**：激活车辆灯光短暂闪烁。
- **Honk**：短时间激活车辆喇叭。
- **Flash & honk**：同时进行灯光闪烁和喇叭鸣响。
- **Lock reduced guard**：以降低警戒级别的方式锁车。

{% important %}
**Honk** 和 **Flash** 控件过去曾导致 12&nbsp;V 电池耗电问题。
请谨慎使用！
{% endimportant %}

#### 设备追踪器（device tracker）

前往 Volvo 开发者门户查看[可用性](https://developer.volvocars.com/apis/location/v1/overview/#availability)。

- **Location**：车辆当前位置。

#### 锁（lock）

- **Lock**：锁定或解锁车辆，并报告车辆当前的锁定状态。

#### 传感器（sensor）

- **Car connection**：车辆的连接状态。
- **Direction**：车辆行驶的方向。
- **Distance to service**：距离下次保养的剩余里程。
- **Odometer**：里程表。
- **Service**：指示是否需要保养以及原因。
- **Time to engine service**：距离下次保养的剩余发动机小时数。
- **Time to service**：距离下次保养的剩余时间。
- **Trip automatic average speed**：自动行程表上的平均速度。
- **Trip automatic distance**：自动行程表上的总里程。
- **Trip manual average speed**：手动行程表上的平均速度。
- **Trip manual distance**：手动行程表上的总里程。

### 纯电动和插电式混合动力

#### 传感器（sensor）

- **Average energy consumption since charge**：自上次电池充电以来的平均能耗。
- **Battery**：电池当前的电量状态。
- **Battery capacity**：电池总容量。
- **Distance to empty battery**：电动续航里程。

#### 特定车型的传感器

前往 Volvo 开发者门户查看[支持的车型列表](https://developer.volvocars.com/apis/energy/v2/overview/#availability)。

- **Charging connection status**：充电连接状态。
- **Charging limit**：车内配置的充电限制。
- **Charging power**：当前充电功率。
- **Charging power status**：指示是否正在供电。
- **Charging status**：指示车辆是否正在充电。
- **Charging type**：交流或直流。
- **Estimated charging time**：达到目标电池电量的预计充电时间。
- **Trip automatic average energy consumption**：自动行程表上的平均能耗。
- **Target battery charge level**：车内配置的目标电池电量。
- **Trip manual average energy consumption**：手动行程表上的平均能耗。

### 纯燃油和插电式混合动力

#### 按钮（button）

- **Start engine**：启动发动机 15 分钟。
- **Stop engine**：停止发动机。

#### 传感器（sensor）

- **Distance to empty tank**：燃油续航里程。
- **Fuel amount**：剩余燃油量。
- **Trip automatic average fuel consumption**：自动行程表上的平均油耗。
- **Trip manual average fuel consumption**：手动行程表上的平均油耗。

{% include integrations/actions.md %}

## 示例

### 自动化：车门未关时通知

此示例在所选车门或尾门保持打开五分钟时发送通知。

```yaml
alias: "Notify if Volvo doors are left open"
triggers:
  - trigger: state
    entity_id:
      - binary_sensor.volvo_YOUR_MODEL_door_front_left
      - binary_sensor.volvo_YOUR_MODEL_door_front_right
      - binary_sensor.volvo_YOUR_MODEL_door_rear_left
      - binary_sensor.volvo_YOUR_MODEL_door_rear_right
      - binary_sensor.volvo_YOUR_MODEL_tailgate
    to: "on"
    for:
      minutes: 5
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      message: "A Volvo door or the tailgate has been left open for five minutes."
```

### 预计充电完成时间

Volvo API 仅提供预计充电时间（以分钟为单位）。要计算完成时间，您可以使用下面的模板创建一个**模板传感器**辅助元素。

{% raw %}

```jinja2
{% set charging_time =
  states('sensor.volvo_YOUR_MODEL_estimated_charging_time') | int(0) %}
{% if charging_time > 0 -%}
  {% set new_time = now() + timedelta(minutes=charging_time) %}
  {{ new_time }}
{%- else -%}
  {{ this.state }}
{%- endif %}
```

{% endraw %}

将 **Device class** 设置为 **Timestamp**，并可选择在 **Device** 中选择您的车辆。

## 数据更新

**Volvo** 集成以不同的间隔从 API 获取数据：

- **每 30 分钟**：车辆连接状态、诊断、轮胎和警告。
- **每 15 分钟**：制动、发动机警告、位置和里程表。
- **每 2 分钟**：能源数据、发动机状态、燃油状态和统计数据。
- **每分钟**：车门、锁和车窗状态。

如果您决定自定义轮询间隔，请注意每天最多 10,000 次请求。
每次轮询操作大约包含十几次调用（取决于车型）。

## 已知限制

### Volvo app comparison

The official Volvo app has access to a more feature-rich API. As a result, this integration cannot provide live updates, display tire pressure values, start air purifying, schedule climatization, show climatization status, and so on.

### Token lifetime

Volvo tokens can be refreshed for up to three months. After that, you need to reauthenticate. The integration notifies you when reauthentication is required.

## Troubleshooting

### `charging_power_status` 实体显示 `fault` 值或不可用

- 某些车型在已连接但充电桩没有供电时（例如充电桩被暂停）会报告 `fault`。
- 此字段在 API 中文档不完善，因此我们需要在使用过程中逐步了解可能的取值。如果检测到未知值，该实体将变为 `unavailable` 并记录一条警告。如果还没有其他人提交，请[提交一个工单](https://github.com/home-assistant/core/issues/new?template=bug_report.yml)，并附上日志中提到的值。

### API 可用性

#### 症状

当一个或多个 Volvo API 端点无法正常响应时，**Volvo** {% term integration %} 的实体可能会变为不可用。

#### 解决方法

一旦 API 恢复可用，该集成将自动重新启用受影响的实体。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}

删除集成后，请前往 Volvo 开发者门户的 [API 应用程序页面](https://developer.volvocars.com/account/#your-api-applications)，删除您用于 Home Assistant 集成的应用程序。
