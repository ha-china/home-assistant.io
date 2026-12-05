---
description: 在 Home Assistant 中集成 Airly 的说明。
ha_release: 0.101
ha_domain: airly
---

**Airly** {% term integration %} 集成使用 [Airly](https://airly.org/) 网络服务作为您所在位置空气质量数据的来源。

## 使用场景

- 当空气质量变差时，收到包含 Airly 建议的通知。
- 当颗粒物浓度上升时，自动打开空气净化器或通风设备。
- 当室外空气受到污染时，收到保持窗户关闭的提醒。
- 在仪表盘上显示当前的室外空气质量。
- 在历史面板中跟踪空气质量随时间的变化。

请参阅[自动化示例](#automation-examples)，将其作为起点。

## 前提条件

此集成需要一个免费的 Airly API 密钥。获取方法如下：

1. 前往 [Airly for developers](https://developer.airly.org/en/register) 门户。
2. 输入您的姓名、电子邮件地址、密码以及一段关于您计划如何使用 API 的简短描述来创建账户。或者，使用您的 GitHub、Google 或 Facebook 账户注册。
3. 打开 Airly 发送给您的电子邮件中的激活链接。
4. 登录您的 Airly for developers 账户。
5. 复制您的 API 密钥。设置集成时需要用到它。

{% include integrations/config_flow.md %}

{% configuration_basic %}
API key:
    description: "您的 Airly 账户的 API 密钥。"
Location:
    description: "要获取空气质量数据的位置。默认情况下，Home Assistant 使用您的家庭位置。"
{% endconfiguration_basic %}

## 支持的功能

**Airly** 集成提供以下实体。具体创建哪些实体取决于距离您位置最近的 Airly 测量站所提供的数据。

### 传感器

- **通用空气质量指数**
  - **描述**：显示您所在位置的通用空气质量指数（CAQI）。`level`、`description` 和 `advice` 属性提供人类可读的空气质量等级以及来自 Airly 的建议。
- **PM1**
  - **描述**：显示直径小于 1 微米的颗粒物浓度，单位为微克/立方米。
- **PM2.5**
  - **描述**：显示直径小于 2.5 微米的颗粒物浓度，单位为微克/立方米。`limit` 和 `percent` 属性显示建议限值以及实测值占该限值的百分比。
- **PM10**
  - **描述**：显示直径小于 10 微米的颗粒物浓度，单位为微克/立方米。`limit` 和 `percent` 属性显示建议限值以及实测值占该限值的百分比。
- **一氧化碳**
  - **描述**：显示一氧化碳浓度，单位为微克/立方米。`limit` 和 `percent` 属性显示建议限值以及实测值占该限值的百分比。
- **二氧化氮**
  - **描述**：显示二氧化氮浓度，单位为微克/立方米。`limit` 和 `percent` 属性显示建议限值以及实测值占该限值的百分比。
- **臭氧**
  - **描述**：显示臭氧浓度，单位为微克/立方米。`limit` 和 `percent` 属性显示建议限值以及实测值占该限值的百分比。
- **二氧化硫**
  - **描述**：显示二氧化硫浓度，单位为微克/立方米。`limit` 和 `percent` 属性显示建议限值以及实测值占该限值的百分比。
- **湿度**
  - **描述**：显示相对湿度，单位为百分比。
- **气压**
  - **描述**：显示大气压力，单位为百帕。
- **温度**
  - **描述**：显示空气温度，单位为摄氏度。

## 自动化示例

以下示例展示了如何在 Home Assistant 自动化中使用此集成。这些示例仅作为起点，您可以以此为灵感创建自己的自动化。

{% include docs/paste_yaml_tip.md %}

### 自动化：空气质量差时发送通知

当通用空气质量指数超过 75（即指数进入“高”范围）时，此自动化会发送通知。消息中包含当前指数值以及 Airly 提供的建议。

在自动化编辑器中：

- **触发器**：数值状态越过阈值
  - **实体**：通用空气质量指数（`sensor.airly_common_air_quality_index`）
  - **高于**：`75`
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）
  - **标题**：`Poor air quality`
  - **消息**：当前指数值以及来自 Airly 的建议

{% details "空气质量差时发送通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when the air quality is poor"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.airly_common_air_quality_index
      above: 75
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Poor air quality"
        message: >
          The air quality index is
          {{ states('sensor.airly_common_air_quality_index') }}.
          {{ state_attr('sensor.airly_common_air_quality_index', 'advice') }}
{% endexample %}

{% enddetails %}

### 自动化：根据 PM2.5 浓度控制空气净化器

这两个自动化在 PM2.5 浓度超过 25 µg/m³ 时打开空气净化器，在浓度低于 15 µg/m³ 时将其关闭。使用两个不同的阈值可以避免当浓度在单一阈值附近波动时，净化器反复开关。

在自动化编辑器中，创建第一个自动化：

- **触发器**：数值状态越过阈值
  - **实体**：PM2.5（`sensor.airly_pm2_5`）
  - **高于**：`25`
- **动作**：打开风扇
  - **目标**：空气净化器（`fan.air_purifier`）

{% details "打开空气净化器的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on the air purifier when PM2.5 is high"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.airly_pm2_5
      above: 25
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.air_purifier
{% endexample %}

{% enddetails %}

然后创建第二个自动化：

- **触发器**：数值状态越过阈值
  - **实体**：PM2.5（`sensor.airly_pm2_5`）
  - **低于**：`15`
- **动作**：关闭风扇
  - **目标**：空气净化器（`fan.air_purifier`）

{% details "关闭空气净化器的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off the air purifier when PM2.5 is low"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.airly_pm2_5
      below: 15
  actions:
    - action: fan.turn_off
      target:
        entity_id: fan.air_purifier
{% endexample %}

{% enddetails %}

## 数据更新

Airly API 每天允许 100 次数据更新。因此，配置的 Airly 实例越多，更新频率就越低。配置一个 Airly 实例时，数据每 15 分钟更新一次；配置两个实例时，数据每 30 分钟更新一次；配置三个实例时，数据每 45 分钟更新一次，依此类推。

## 已知限制

Airly 每天允许 100 次数据更新。随着您添加 Airly 集成实例，数据更新频率会降低，如[数据更新](#data-updates)中所述。

## 故障排除

{% details "无法设置集成：该区域没有测量站" %}

### 症状：该区域没有 Airly 测量站

当您尝试设置集成时，Home Assistant 显示消息“该区域没有 Airly 测量站”。

#### 描述

Airly 仅为其测量站覆盖的位置提供数据。在设置过程中，集成首先在您输入的精确坐标处查找数据。如果该点没有数据，则会在 5 公里范围内查找最近的测量站。如果两次查找都没有找到测量站，设置将停止并显示此消息。

#### 解决方法

1. 打开 [Airly 地图](https://airly.org/map/)，检查您的位置附近是否有测量站。
2. 如果附近有测量站，请重新设置集成，并输入更靠近该测量站的坐标。

{% enddetails %}

{% details "传感器不可用" %}

### 症状：传感器变为不可用

Airly 传感器显示为不可用，或者 {% my integrations title="**Settings** > **Devices & services**" %} 页面上的 Airly 条目显示**正在重试设置**。{% my logs title="**Settings** > **System** > **Logs**" %} 中包含类似“An error occurred while retrieving data from the Airly API for Airly: ...”的消息。

#### 描述

当集成无法从 Airly 获取数据时，会将其传感器标记为不可用。冒号后面的文字说明了原因：

- “no measuring stations in this area”：距离您位置最近的测量站已停止报告数据。测量站可能暂时离线，也可能已被移除。
- `AirlyError(429, ...)`：您的 API 密钥的每日请求限额已用完。该限额在 UTC 午夜重置。
- 其他任何文字：Home Assistant 无法访问 Airly 服务，或者服务返回了错误。

#### 解决方法

- 如果测量站停止报告数据，请打开 [Airly 地图](https://airly.org/map/)，检查该测量站是否仍然处于活动状态。如果测量站恢复，传感器会自动重新变为可用。如果测量站已被移除，请使用靠近另一个测量站的坐标重新添加集成，然后删除旧条目。现有条目的位置无法更改。新条目会创建新的传感器，因此请更新所有使用旧传感器的自动化和仪表盘。
- 如果请求限额已用完，请等待 UTC 午夜。传感器会自动重新变为可用。如果这种情况经常发生，请检查同一个 API 密钥是否也被其他应用程序或另一个 Home Assistant 安装使用。要查看剩余的请求数量，请前往 {% my repairs title="**Settings** > **System** > **Repairs**" %}，选择三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **System information**。
- 在其他所有情况下，请检查 Home Assistant 是否可以访问互联网。集成会自动重试。

{% enddetails %}

{% details "缺少部分传感器" %}

### 症状：传感器列表中的部分传感器未被创建

某些传感器（例如**一氧化碳**或**臭氧**）在您的 Airly 条目中不存在。

#### 描述

集成只为设置集成时最近测量站所报告的测量项目创建传感器。并非每个测量站都会测量所有数值。

#### 解决方法

如果测量站后来开始报告更多数值，请重新加载集成。前往 {% my integrations title="**Settings** > **Devices & services**" %}，选择 **Airly**，选择条目旁边的三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择**重新加载**。

{% enddetails %}

{% details "Home Assistant 要求提供新的 API 密钥" %}

### 症状：Airly 身份验证失败，请更新您的 API 密钥

Home Assistant 要求您重新进行 Airly 集成的身份验证，或者日志中显示消息“Authentication failed for Airly, please update your API key”。

#### 描述

您的 API 密钥不再被 Airly 接受。例如，当密钥在 [Airly for developers](https://developer.airly.org/) 页面上被撤销或重新生成时，就会发生这种情况。

#### 解决方法

1. 在 [Airly for developers](https://developer.airly.org/) 页面上生成一个新的 API 密钥。
2. 如果 Home Assistant 显示重新身份验证提示，请选择它并输入新的 API 密钥。
3. 否则，请前往 {% my integrations title="**Settings** > **Devices & services**" %}，选择 **Airly**，选择条目旁边的三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择**重新配置**。输入新的 API 密钥。

如果新密钥被拒绝并显示消息“No Airly measuring stations in this area.”，则表示您所在位置附近的测量站已不可用。请参阅传感器不可用的解决方法。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
