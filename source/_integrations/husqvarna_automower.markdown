---
description: 将 Husqvarna Automower 割草机器人集成到 Home Assistant 的说明。
ha_release: 2024.3
ha_domain: husqvarna_automower
---

**Husqvarna Automower** {% term integration %} 通过 Husqvarna 的云 API 提供 Husqvarna Automower 割草机器人的连接。仅支持带有 *Automower® Connect* 或 *Automower® Connect Module* 的割草机器人。

要使用此集成，您必须使用您的 Husqvarna 账户正确配置 OAuth2 凭据。有关该流程的总体概述，请参阅[此指南](https://developer.husqvarnagroup.cloud/docs/get-started)。
需要使用您在 *Automower® Connect* 手机应用中使用的 Husqvarna 账户用户名/密码。大多数用户可能在割草机器人初始设置时已经创建了 Husqvarna 账户。

1. 前往 [Husqvarna Developer Portal](https://developer.husqvarnagroup.cloud) 并使用您的 Husqvarna 账户登录。出现提示时，授权 *Developer Portal* 访问您的 Husqvarna 账户。

2. 登录后，您将自动重定向到"My applications"。（否则请前往：[Applications](https://developer.husqvarnagroup.cloud/applications)）

3. 创建一个新应用：
   - 名称（Name）为必填项，可以是任意内容，例如"My Home Assistant"

   - 描述（Description）为可选项

   - 重定向 URL：`https://my.home-assistant.io/redirect/oauth`
     请确保复制粘贴时 URL 末尾没有附加多余的空格。

    ![Create new Application](/home-assistant/images/integrations/husqvarna_automower/create_new_application.png)

   - 点击 **CREATE**。系统将生成并显示 *Application Key* 和 *Application Secret*。请像保护用户名和密码一样保护这些信息。

4. 点击 **CONNECT NEW API** 并连接 **Authentication API**。
   ![Authentication API*](/home-assistant/images/integrations/husqvarna_automower/connect_authentication_api.png)

5. 再次点击 **CONNECT NEW API** 并连接 **Automower Connect API**。
   ![Automower Connect API](/home-assistant/images/integrations/husqvarna_automower/connect_automower_api.png)

6. 在浏览器中保持此标签页打开，并继续进行 Home Assistant 配置。
   ![Application Overview](/home-assistant/images/integrations/husqvarna_automower/application_overview.png)

{% include integrations/config_flow.md %}

{% details "I have manually disabled My Home Assistant" %}

如果您的安装中没有 [My Home Assistant](/home-assistant/integrations/my)，
您可以改用 `<HOME_ASSISTANT_URL>/auth/external/callback` 作为重定向 URI。

`<HOME_ASSISTANT_URL>` 必须与配置/身份验证过程中使用的地址相同。

内部示例：`http://192.168.0.2:8123/auth/external/callback`、`http://homeassistant.local:8123/auth/external/callback`。"

{% enddetails %}

{% configuration_basic %}
Name:
  description: "输入所提供凭据的名称。您可以选择自己喜欢的名称。"
OAuth Client ID:
  description: "输入您的 Husqvarna 开发者应用中的 Application key。"
OAuth Client Secret:
  description: "输入您的 Husqvarna 开发者应用中的 Application secret。"
{% endconfiguration_basic %}

## 故障排除

如果您的凭据出现错误，可以在[应用凭据](/home-assistant/integrations/application_credentials/)页面上删除它们。

## 实体

启用 Husqvarna Automower 集成后，您应该会看到以下实体：

### 二进制传感器（Binary sensor）

该集成将创建以下二进制传感器：

- 电池充电  
  *割草机器人当前正在充电。当它因电量低而自主返回充电座时，以及充满电后离开充电座去割草时，它会报告此状态。*
- 离开充电座  
  *割草机器人当前正在离开充电站并前往起始点。*

### 按钮（Button）（如果可用）

该集成将创建以下按钮：

- **Confirm Error**（如果可用）：用于确认割草机器人的轻微错误。
- **Reset cutting blade usage time**（如果可用）：重置切割刀片的使用时间。
- **Sync clock**：将割草机器人的时钟与 Home Assistant 中设置的时间同步。

### 日历（Calendar）

该集成将为所有割草机器人创建一个 {% term calendar %} 实体。该日历显示所有当前和即将到来的日程安排。

### 设备追踪器（Device tracker）（如果可用）

该集成将创建一个设备追踪器实体，以显示割草机器人的位置。

### 事件（Event）（如果可用）

- 以事件形式显示最近的错误。
- 包含附加上下文信息：`severity`、`latitude`、`longitude` 和 `date_time`。

#### 示例属性

| 属性          | 描述                                     |
|---------------|----------------------------------------|
| `event_type`  | 错误代码（例如 `tilt_error`）           |
| `severity`    | 错误严重程度（例如 `error`、`warning`） |
| `latitude`    | 发生错误的纬度                          |
| `longitude`   | 发生错误的经度                          |
| `date_time`   | 错误的时间戳                            |

#### 使用场景

- 当割草机器人被抬起或卡住时发送通知。
- 在地图上显示最近错误的位置

{% note %}
只有当收到新消息时才会创建该实体。如果割草机器人尚未报告任何错误，该实体将不会显示。
{% endnote %}

### 割草机（Lawn mower）

该集成将创建一个割草机实体来控制割草机器人。此实体可以：

- 恢复日程安排
- 暂停割草
- 停放至下一个日程安排

### 数字（Number）（如果可用）

#### 切割高度

该集成将创建一个数字实体，用于更改割草机器人的切割高度。此实体[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。您必须手动启用它。API 无法检测割草机器人是否具备远程更改切割高度的能力。在启用此功能之前，请参阅割草机器人的文档。根据割草机器人的不同，您可能只能将该实体作为传感器被动使用，而不能主动使用它来更改切割高度。
可能的取值范围为 1（草保持较短）到 9（草保持较高）。

#### 工作区域的切割高度

如果您的割草机器人支持工作区域，该集成将创建一个数字实体，用于更改割草机器人每个工作区域的切割高度。切割高度的可能取值为默认切割高度的 0%（草保持较短）到 100%（草保持较高）。注意：目前尚无法通过 Home Assistant 更改默认切割高度。

### 选择（Select）（如果可用）

该集成将创建一个选择实体，用于选择割草机器人的前照灯模式。

### 传感器（Sensor）

该集成将创建以下传感器：

- 电池电量
- 切割刀片使用时间（如果可用）
- 错误。例如：*割草机器人倾斜*、*超出地理围栏*。
- 停机时间（如果可用）
- 不活动原因（如果可用）。例如：*正在搜索卫星*或*规划中*。
- 剩余充电时间
- 受限原因。例如：*周计划*、*霜冻*或*每日限制*。
- 模式
- 下次启动
- 充电循环次数
- 碰撞次数
- 总充电时间
- 总切割时间
- 总行驶距离
- 总运行时间
- 总搜索时间
- 正常运行时间（如果可用）
- 工作区域（如果可用）。例如：*My lawn*、*Front lawn*、*Back lawn*

对于每个启用了系统化割草的工作区域，将创建以下传感器：

- 进度（百分比）
- 上次完成时间

### 开关（Switch）

#### Avoid（如果可用）

该集成将为您的割草机器人定义的每个禁行区域创建一个开关。当开关打开时，割草机器人会避开相应区域。当开关关闭时，割草机器人会进入相应区域。

#### Enable schedule

该集成将创建一个开关，用于启用或禁用割草机器人的日程安排。如果开关打开，割草机器人将按照日程安排进行割草。如果开关关闭，割草机器人将返回充电座并停放，直至另行通知。

#### 工作区域（如果可用）

该集成将为您的割草机器人定义的每个工作区域创建一个开关。当开关打开时，割草机器人会在相应区域割草。当开关关闭时，割草机器人不会在相应区域割草。

{% include integrations/actions.md %}

## 已知限制

- 只能在 Automower Connect 应用中配置的日程安排期间使用 `lawn_mower.start_mowing` 动作启动割草机器人。要在计划时间之外启动割草机器人，请使用 `husqvarna_automower.override_schedule` 动作。在这两种情况下，电池都必须事先充满电。
- 搭载 EPOS 技术的割草机器人不支持禁行区域处理。

## 移除集成

可以按照以下步骤移除此集成：

{% include integrations/remove_device_service.md %}
