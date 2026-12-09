---
description: Nintendo Switch Parental Controls 集成允许您通过 Nintendo Switch Parental Controls 服务监控和控制孩子的屏幕使用时间。
ha_release: 2025.11
ha_domain: nintendo_parental_controls
---

**Nintendo Switch Parental Controls** {% term integration "integration 集成" %} 与 Nintendo Switch Parental Controls 服务集成，让家长能够监控和控制孩子的屏幕使用时间。

## 支持的设备

Nintendo Switch Parental Controls 移动应用支持的设备均受此集成支持。

## 前提条件

要使用 Nintendo Switch Parental Controls 集成，您必须获取 Nintendo 账户的身份验证令牌。此过程必须在**未安装**官方 Nintendo Switch Parental Controls 移动应用的设备上进行。该集成需要拦截身份验证流程，而这一流程通常由应用自动处理。

您需要：
- 您的 Nintendo 账户凭据。
- 一台未安装官方应用的电脑或移动设备。

## 配置

 1. 在 Home Assistant 界面中，前往 {% my integrations title="**Settings** > **Devices & services**" %}。

 2. 选择**添加集成**，然后搜索 **Nintendo Switch Parental Controls**。

 3. 系统将提示您提供**访问令牌（Access token）**。选择对话框描述中提供的链接。此链接对您的设置会话是唯一的。

 4. 将打开一个新的浏览器标签页。使用您的凭据登录 Nintendo 账户。

 5. 登录成功后，您将看到**关联外部账户（Linking an External Account）**页面。对于您想要关联的 Nintendo 账户，右键点击红色的**选择此人（Select this person）**按钮，然后选择**复制链接（Copy Link）**（或**复制链接地址（Copy Link Address）** / **复制 URL（Copy URL）**，具体取决于您的浏览器）。

    - **重要提示**：不要直接点击该按钮，否则会导致页面跳转，使您无法获取所需的令牌。

    - 复制的链接格式应类似于 `npf54789befxxxxxxxx://auth#session_token_code={redacted}&state={redacted}&session_state={redacted}`。

 6. 关闭 Nintendo 账户的浏览器标签页。

 7. 将复制的完整链接（整个字符串）粘贴到 Home Assistant 配置对话框的**访问令牌（Access Token）**字段中。

 8. 选择**提交**。

 9. 配置流程随后会显示更多选项。

10. 选择**提交**以完成设置。

## 支持的功能

### 实体

**Nintendo Switch Parental Controls** 集成提供以下实体。

#### 数字（Number）

- **今日最长屏幕使用时间（Max screentime today）**
  - **描述**：今天允许的最大屏幕使用时间，如需不限时，请设置为 `-1`。将其设置为 `0` 并打开**暂停软件（Suspend software）**开关，即可“锁定”您的 Nintendo Switch。

#### 选择（Select）
- **限制模式（Restriction mode）**
  - **描述**：控制是每天应用相同的屏幕使用时间限制，还是一周中的每一天都有各自独立的限制。

#### 传感器（Sensor）

- **已用屏幕使用时间（Used screen time）**
  - **描述**：给定设备当前已使用的屏幕使用时间。
  - **计量单位**：`minutes`
  - **设备类别**：`duration`
- **剩余时间（Time remaining）**
  - **描述**：设备的剩余总时间。
  - **计量单位**：`minutes`
  - **设备类别**：`duration`
- **上次同步（Last synced）**
  - **描述**：Switch 上次从 Nintendo 应用家长控制设置的时间。在您更改限制、就寝时间或奖励时间后，一旦此传感器的时间超过更改时间，Switch 即已应用新设置。Switch 仅在联网时才会同步。这是一个诊断类传感器。
  - **设备类别**：`timestamp`

#### 开关（Switch）

- **暂停软件（Suspend software）**
  - **描述**：启用后，当到达就寝闹钟时间或超过最大屏幕使用时间时，将自动暂停正在运行的软件。关闭此开关可让软件在这些限制之后继续运行。

#### 时间（Time）

- **就寝闹钟（Bedtime alarm）**
  - **描述**：为给定设备设置的就寝时间，到达此时间时，Switch 可以“锁定”或在左上角显示提醒。
- **就寝结束时间（Bedtime end time）**
  - **描述**：就寝限制应结束的时间。设置为 00:00 可禁用。就寝结束时间接受 05:00 至 09:00 之间的值。

{% include integrations/actions.md %}

## 数据更新

该集成每 60 秒{% term polling "polling 轮询" %}一次 Nintendo 的服务器。

## 已知限制

- 该集成目前尚未提供移动应用中的全部功能，后续更新将会扩展。
- 需要云连接，因为无法与您的 Switch 建立本地连接。
- 奖励时间的取值范围由 Nintendo 设定，因此无法更改。
- 更改 PIN 码时，Nintendo 会自动向您发送一封电子邮件。该集成无法禁用此邮件，但邮件中不包含 PIN 码本身。

## 故障排除

### Home Assistant 中的数据未更新

请确保 Switch 可以访问互联网，否则使用数据将不会发送到 Nintendo。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
