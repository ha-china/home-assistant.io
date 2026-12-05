---
description: 配置 Jandy iAquaLink 集成的说明。
ha_release: 0.99
ha_domain: iaqualink
---

**Jandy iAquaLink** {% term integration %} 集成让您可以从 Home Assistant 监控和控制受支持的 Jandy 泳池和水疗（spa）系统。根据连接到控制器的设备，您可以查看水温和气温、控制水泵和水景等辅助设备、管理兼容的泳池灯，以及调节受支持的泳池或水疗加热器。

使用场景：在回家前打开水疗加热器、在日落时自动开启泳池灯、在防冻保护激活时收到通知，或将泳池设备状态添加到仪表盘以便一目了然地查看。

## 支持的设备

该集成支持通过 iAquaLink 云服务使用以下平台之一进行管理的泳池和水疗系统：

- iAquaLink 2.0 (iQ20)
- eXO

Home Assistant 中出现的实体取决于您在 iAquaLink 系统中配置的设备。例如，如果您的系统有水疗加热器、泳池灯、清洁器或瀑布回路，Home Assistant 可以为这些功能创建实体。

## 不支持的设备

其他 iAquaLink 系统不受支持。未在 iAquaLink 应用或云服务中公开的设备也无法添加到 Home Assistant。

## 前提条件

1. 创建一个账户，并使用 iAquaLink 应用或 [iAquaLink 网站](https://site.iaqualink.net/signin) 登录。
2. 将您的设备添加到上一步创建的账户中，通常使用设备的序列号。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Username:
    description: "用于通过 iAquaLink 应用或网站登录您账户的电子邮件地址。"
Password:
    description: "与您账户关联的密码。"
{% endconfiguration_basic %}

## 支持的功能

### 实体

**Jandy iAquaLink** 集成提供以下实体。

#### 二进制传感器

- **防冻保护**
  - **描述**：指示控制器是否已启用防冻保护。
  - **备注**：仅在公开防冻保护状态的系统上可用。

#### 气候

- **泳池加热器**或**水疗加热器**
  - **描述**：让您可以打开或关闭受支持的加热器，并设置目标水温。
  - **模式**：制热、关闭
  - **备注**：仅当您的 iAquaLink 系统公开可控制的加热器时才会创建。

#### 灯

- **泳池和水疗灯**
  - **描述**：让您可以打开或关闭兼容的灯。
  - **备注**：某些灯还支持亮度调节或效果选择，具体取决于您的 iAquaLink 系统公开的硬件。

#### 传感器

- **温度传感器**
  - **描述**：报告控制器公开的数值，例如泳池、水疗或空气温度。
  - **备注**：温度单位遵循您在 iAquaLink 系统中配置的单位。

- **其他数值传感器**
  - **描述**：当控制器通过云服务公开其他数值读数时，这些读数可能可用。

#### 开关

- **辅助设备**
  - **描述**：让您可以打开或关闭受支持的辅助回路。
  - **示例**：过滤泵、清洁器、瀑布、鼓风机以及连接到辅助继电器的其他设备。
  - **备注**：具体的开关实体取决于您的泳池或水疗系统的配置方式。

## 示例

使用 Jandy iAquaLink 集成可以创建的自动化示例。

### 按计划预热泳池

此自动化在每个工作日下午打开水疗加热器并设置目标温度。

此示例假设您的 iAquaLink 系统配置为使用华氏度。

{% details "Example YAML configuration" %}

```yaml
alias: "Preheat spa before evening"
description: >
  Turn on the spa heater and set the target temperature every weekday afternoon.
triggers:
  - trigger: time
    at: "16:30:00"
conditions:
  - condition: time
    weekday:
      - mon
      - tue
      - wed
      - thu
      - fri
actions:
  - action: climate.set_temperature
    target:
      entity_id: climate.spa_heater
    data:
      hvac_mode: heat
      temperature: 100
```

{% enddetails %}

### 防冻保护开启时通知

当您的控制器激活防冻保护时，此自动化会发送通知。

{% details "Example YAML configuration" %}

```yaml
alias: "Notify when freeze protection starts"
description: >
  Send a notification when the pool controller enables
  freeze protection.
triggers:
  - trigger: state
    entity_id: binary_sensor.freeze_protection
    to: "on"
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      title: "Pool freeze protection active"
      message: >
        The Jandy controller has enabled freeze protection.
```

{% enddetails %}

## 数据更新

此集成使用云端 {% term polling %} 来刷新来自 iAquaLink 系统的数据，例如设备状态、传感器读数和气候数值。Home Assistant 大约每 15 秒更新一次这些数据。

## 已知限制

只有通过 iAquaLink 云服务公开的设备才能添加到 Home Assistant。您看到的实体取决于控制器型号以及在 iAquaLink 应用中配置的泳池或水疗设备。

如果您需要支持其他 iAquaLink 平台，请在 iaqualink-py Python 库的[仓库](https://github.com/flz/iaqualink-py/issues)中提交请求。

## 故障排除

{% details "Cannot sign in during setup" %}

**症状：** 设置因身份验证或登录错误而失败。

1. 确保您可以使用相同的电子邮件地址和密码登录 [iAquaLink 网站](https://site.iaqualink.net/signin)或 iAquaLink 应用。
2. 检查您的电子邮件地址和密码中是否有额外的空格或输入错误。
3. 如果您最近更改了密码，请前往 {% my integrations title="**Settings** > **Devices & services**" %}，打开 **Jandy iAquaLink** 的三点菜单，然后选择 **重新配置**。

{% enddetails %}

{% details "Setup succeeds, but no systems or entities appear" %}

**症状：** 集成已添加，但 Home Assistant 中没有显示任何泳池或水疗系统。

1. 确认设备已在 iAquaLink 应用中列在您在 Home Assistant 中使用的同一账户下。
2. 验证您的系统是否在受支持的系统列表中。
3. 如果账户中只包含不受支持的系统，Home Assistant 将不会创建任何设备或实体。

{% enddetails %}

{% details "Some equipment is missing" %}

**症状：** 您的泳池或水疗系统已添加，但缺少一个或多个预期的实体。

1. 打开 iAquaLink 应用，确认缺失的设备在那里可见且可控制。
2. 该集成仅为 iAquaLink 云服务公开的设备创建实体。
3. 前往 {% my integrations title="**Settings** > **Devices & services**" %}，选择 **Jandy iAquaLink**，并在制造商应用中进行更改后重新加载集成。

{% enddetails %}

{% details "Entities become unavailable" %}

**症状：** 一个或多个 iAquaLink 实体显示为不可用。

1. 检查 Home Assistant 是否可以访问互联网。
2. 打开 iAquaLink 应用或网站，验证控制器是否在线。
3. 如果 iAquaLink 服务不可用，请等待几分钟，然后重新加载集成。

{% enddetails %}

{% details "Enable debug logging" %}

如果您需要在日志中查看更多详细信息，请将以下内容添加到您的 YAML 配置中：

```yaml
logger:
  default: info
  logs:
    iaqualink: debug
    homeassistant.components.iaqualink: debug
```

重现问题后，请检查日志中与该集成相关的信息。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
