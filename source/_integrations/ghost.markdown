---
description: 将 Ghost 与 Home Assistant 集成的说明。
ha_release: '2026.3'
ha_domain: ghost
---

**Ghost** {% term integration %} 集成允许您在 Home Assistant 中监控您的 [Ghost](https://ghost.org) 出版物的各项指标，包括会员数量、收入、文章统计以及邮件通讯的表现。

## 前提条件

- 一个运行 6.0 或更高版本的 Ghost 站点
- 一个 Ghost 管理员员工用户账户

### 创建 Ghost Admin API 集成

1. 在 Ghost Admin 中，前往 **Settings** > **Integrations**。
2. 在 **Custom Integrations** 下，选择 **Add custom integration**。
3. 输入一个名称，例如 **Home Assistant**。
4. 复制 **API URL**。
5. 复制 **Admin API Key**。

{% include integrations/config_flow.md %}

{% configuration_basic %}
API URL:
    description: "您的 Ghost 站点的 API URL。您可以在 Ghost Admin 的 **Settings** > **Integrations** > **Custom** 下找到它。"
Admin API Key:
    description: "您的 Ghost 站点的 Admin API 密钥。您可以在 Ghost Admin 的 **Settings** > **Integrations** > **Custom** 下找到它。"
{% endconfiguration_basic %}

## 支持的功能

### 实体

**Ghost** 集成提供以下实体。

#### 传感器

##### 会员指标

- **Total Members**：订阅者总数
- **Paid Members**：付费订阅者数量
- **Free Members**：免费订阅者数量
- **Comped Members**：赠送订阅者数量
- **Gift Members**：拥有礼品订阅的订阅者数量

##### 收入指标

- **MRR**：月度经常性收入（美元）
- **ARR**：年度经常性收入（美元）

##### 内容指标

- **Published Posts**：已发布文章数量
- **Draft Posts**：草稿文章数量
- **Scheduled Posts**：已排期文章数量
- **Latest Post**：最近一篇文章的标题
- **Total Comments**：评论总数

##### 邮件通讯指标

- **Latest Email**：最近一封邮件通讯的标题
- **Latest Email Sent**：已发送邮件数量
- **Latest Email Opened**：已打开邮件数量
- **Latest Email Open Rate**：打开率百分比
- **Latest Email Clicked**：链接点击次数
- **Latest Email Click Rate**：点击率百分比

##### SocialWeb（ActivityPub）指标

- **SocialWeb Followers**：Fediverse 关注者数量
- **SocialWeb Following**：正在关注的账户数量

##### 邮件通讯订阅者

对于您 Ghost 站点上的每个活跃邮件通讯，都会创建一个额外的传感器，显示该邮件通讯的订阅者数量。

## 数据更新

该集成每 5 分钟{% term polling "polling 轮询" %}一次您的 Ghost 站点以更新传感器数据。

## 示例

### 播报会员数量里程碑

```yaml
automation:
  - alias: "Member milestone celebration"
    triggers:
      - trigger: state
        entity_id: sensor.my_ghost_site_total_members
    conditions:
      - condition: template
        value_template: "{{ trigger.to_state.state | int % 100 == 0 }}"
    actions:
      - action: notify.send_message
        target:
          entity_id: notify.my_device
        data:
          title: "Milestone reached!"
          message: "You now have {{ trigger.to_state.state }} members!"
```

## 已知限制

- 收入指标（MRR/ARR）仅适用于已连接 Stripe 的站点。
- ActivityPub/SocialWeb 指标需要启用 ActivityPub 的 Ghost 6 或更高版本。

## 故障排除

### 无效的 API 密钥

#### 症状：设置过程中出现“Invalid API key”错误

在尝试设置集成时，您收到“Invalid API key”错误。

##### 描述

当 API 密钥格式不正确或密钥已失效时，会出现此错误。

##### 解决方法

要解决此问题，请尝试以下步骤：

1. 确保 API 密钥包含一个冒号（`:`），用于分隔密钥 ID 和密钥（格式：`id:secret`）。
2. 确认您复制的是 Admin API Key，而不是 Content API Key。
3. 检查 Ghost 中的自定义集成是否未被删除或重新生成。

### 无法连接到 Ghost

#### 症状：设置过程中出现“Cannot connect”错误

在尝试设置集成时，您收到连接错误。

##### 描述

当 Home Assistant 无法访问您的 Ghost 站点时，会出现此错误。

##### 解决方法

要解决此问题，请尝试以下步骤：

1. 确认 API URL 正确并包含协议（例如，`https://example.com`）。
2. 确保您的 Ghost 站点可以从您的 Home Assistant 实例访问。
3. 检查是否有防火墙或代理阻止了连接。

### 缺少收入数据

#### 症状：MRR 和 ARR 传感器显示为不可用

MRR（月度经常性收入）和 ARR（年度经常性收入）传感器显示为不可用。

##### 描述

收入传感器需要与 Stripe 建立有效连接并有付费会员。

##### 解决方法

要解决此问题，请检查以下内容：

1. 确认您的 Ghost 站点已连接 Stripe。
2. 确认您至少有一名付费会员。

### 缺少 SocialWeb/ActivityPub 数据

#### 症状：SocialWeb 传感器显示为不可用

SocialWeb 关注者和正在关注传感器显示为不可用。

##### 描述

这些传感器需要启用 ActivityPub 的 Ghost 6 或更高版本。

##### 解决方法

要解决此问题，请检查以下内容：

1. 确认您运行的是 Ghost 6 或更高版本。
2. 确保在您的 Ghost 设置中已启用 ActivityPub。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
