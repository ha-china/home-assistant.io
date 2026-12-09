---
description: 在 Home Assistant 中集成 Tesla Fleet API 的说明。
ha_release: 2024.8
ha_domain: tesla_fleet
---

**Tesla Fleet** {% term integration %} 集成允许您通过 [Tesla Fleet API](https://developer.tesla.com/) 控制 Tesla 车辆和能源站点。

## 前提条件

您需要配置开发者凭据并托管一个公钥文件，以允许 Home Assistant 与您的 Tesla 账户通信。

- 一个已验证邮箱的 [Tesla](https://tesla.com) 账户
- 一个用于托管公钥文件的 Web 域名：
  - [NGINX Home Assistant SSL proxy 附加组件](https://github.com/home-assistant/addons/blob/master/nginx_proxy/DOCS.md)（推荐）
  - 外部托管服务，例如 [FleetKey.net](https://fleetkey.net) 或 [MyTeslamate.com](https://app.myteslamate.com/fleet)

{% warning %}
中国区域目前不受此 {% term integration %} 集成支持。
{% endwarning %}

## Tesla 开发者应用

创建一个 Tesla 开发者应用，将 Home Assistant 与 Tesla Fleet API 连接起来。

1. 创建开发者应用：
   - 前往 [developer.tesla.com/request](https://developer.tesla.com/request)
   - 从下拉菜单中选择您的 Tesla 账户

2. 输入应用详情：
   - 应用名称：用于标识该应用的名称
   - 描述：输入您的集成的简要描述
   - 使用目的：说明您将如何使用该 API（例如 "Home Assistant"）

3. 配置客户端详情：
   - OAuth Grant Type：选择 **Authorization Code and Machine-to-Machine**
   - Allowed Origin URL(s)：输入您域名的 URL，例如 `https://yourdomain.com/`
   - Allowed Redirect URI：输入以下之一：
     - 如果已启用 [`My Home Assistant`](/home-assistant/integrations/my/) 集成（默认启用），则输入字面字符串 `https://my.home-assistant.io/redirect/oauth`。
       - Home Assistant 默认使用[此服务](https://my.home-assistant.io/)将请求重定向到您的实例。
     - 如果未启用 [`My Home Assistant`](/home-assistant/integrations/my/) 集成，则输入 `<HOME_ASSISTANT_URL>/auth/external/callback`。
   - Allowed Returned URL(s)：将此字段留空（非必填）

4. 选择所需的 API 权限范围：
   - Vehicle Information（车辆必选）
   - Vehicle Location（推荐）
   - Vehicle Commands（推荐）
   - Energy Product Information（能源产品必选）
   - Energy Product Settings（推荐）

5. 设置计费（可选）：
   - Tesla 为个人使用提供每月 $10 的免费额度
   - 如有需要，您可以稍后添加计费详情

6. 保存您的凭据：
   - 创建应用后，前往 **View Details** > **Credentials & APIs**
   - 记下您的 **Client ID** 和 **Client Secret** —— 配置 Home Assistant 时需要用到它们。

{% include integrations/config_flow.md %}

1. 添加应用凭据
   - 输入您在 Tesla 开发者应用中的 Client ID 和 Client Secret。
   - 如果您已经配置了恰好一个 Tesla Fleet [应用凭据（application credential）](/home-assistant/integrations/application_credentials/)，此步骤将被跳过。

2. 与 Tesla 进行身份验证：
   - 您将被重定向到 Tesla 的登录页面。
   - 输入您的 Tesla 账户凭据。
   - 在授权页面上，选择 **Select All**，然后选择 **Allow**，以允许您之前选择的所有权限范围。

3. 重定向回 Home Assistant：
   - 确认您要 **Link account to Home Assistant**。

4. 选择区域：
   - Home Assistant 会检测您的 Tesla 账户所在区域并自动为您选择，因此大多数人只需选择 **Submit** 即可。
   - 如果您的车辆或能源站点注册在其他区域，请在继续之前从列表中选择正确的区域。
5. 输入域名：
   - 输入您打算用于托管公钥的域名。
   - 该域名应与您的源域名相同或是其子域名，并且必须使用有效的 SSL 证书。
6. 注册公钥：
   - 将显示的公钥上传到您在第 5 步中输入的域名下的 `.well-known/appspecific/com.tesla.3p.public-key.pem`。
7. 安装虚拟钥匙：
   - 使用智能手机扫描二维码或输入地址，通过 Tesla 应用在您的车辆上安装您的公钥。
   - 此过程需要对每辆车重复进行，2021 年之前制造的 Model S 和 Model X 车辆除外。

## 使用 NGINX 附加组件托管（可选）

1. 创建 NGINX 配置：

   ```shell
   echo 'location /.well-known/appspecific/com.tesla.3p.public-key.pem {
   root /share/tesla;
   }' > /share/nginx_proxy_default_tesla.conf
   ```

2. 将设置过程中显示的公钥复制到 `/share/tesla`

3. 配置 NGINX 附加组件：
    - 前往 **Settings** > **Apps** > **NGINX Home Assistant SSL proxy** > **Configuration**
    - 将 `customize.active` 从 `false` 改为 `true`
    - 将 `config.default` 保持为默认值：`nginx_proxy_default*.conf`

4. 重启 NGINX 附加组件，并验证您的公钥可在以下地址访问：
 `https://yourdomain.com/.well-known/appspecific/com.tesla.3p.public-key.pem`

## 数据更新

当车辆处于唤醒状态时，该 {% term integration %} 集成会每 10 分钟 {% term polling "polling 轮询" %} 一次每辆车。这一设计旨在让大多数用户保持在 Tesla 每月 $10 的免费额度内，您可以在 [Tesla Developer Dashboard](https://developer.tesla.com/en_US/dashboard) 中监控使用情况。能源产品 API 可免费使用。

如果您需要不同的轮询间隔，可以[定义自定义轮询间隔](/home-assistant/common-tasks/general/#defining-a-custom-polling-interval)。

## 命令签名

某些车辆（包括 2023 年底以来制造的所有车辆）要求车辆命令使用私钥进行签名。如果需要签名而密钥未正确设置，车辆 {% term entities %} 实体上的所有 {% term actions %} 动作都将失败并报错。

您必须通过访问 `https://tesla.com/_ak/YOUR_DOMAIN` 并按照 Tesla 应用中的说明，将您的公钥添加到每辆此类车辆上。
如果您使用的是 iPhone，可能需要使用 Safari 打开该网页并完成设置。

更多详情请参阅 [Tesla Fleet API 车辆命令文档](https://developer.tesla.com/docs/fleet-api/endpoints/vehicle-commands#key-pairing)。

## 生成您自己的密钥对

该 {% term integration %} 集成会在 `config/tesla_fleet.key` 自动生成一个私钥。您可以在配置集成之前将其替换为您自己的密钥（例如来自另一个 Home Assistant 实例的密钥）。您可以按照 [Tesla 的文档](https://developer.tesla.com/docs/fleet-api/getting-started/what-is-fleet-api#step-3-generate-a-public-private-key-pair)生成您自己的密钥对。

## 实体

以下是 Tesla Fleet 集成中可用的实体。并非所有实体默认启用，也并非所有值始终可用。

### 车辆

| Domain         | Name                                       | Enabled |
| -------------- | ------------------------------------------ | ------- |
| Binary sensor  | Battery heater                             | No      |
| Binary sensor  | Cabin overheat protection actively cooling | No      |
| Binary sensor  | Charge cable                               | Yes     |
| Binary sensor  | Charger has multiple phases                | No      |
| Binary sensor  | Dashcam                                    | No      |
| Binary sensor  | Front driver door                          | Yes     |
| Binary sensor  | Front driver window                        | Yes     |
| Binary sensor  | Front passenger door                       | Yes     |
| Binary sensor  | Front passenger window                     | Yes     |
| Binary sensor  | Preconditioning enabled                    | No      |
| Binary sensor  | Preconditioning                            | No      |
| Binary sensor  | Rear driver door                           | Yes     |
| Binary sensor  | Rear driver window                         | Yes     |
| Binary sensor  | Rear passenger door                        | Yes     |
| Binary sensor  | Rear passenger window                      | Yes     |
| Binary sensor  | Scheduled charging pending                 | No      |
| Binary sensor  | Status                                     | Yes     |
| Binary sensor  | Tire pressure warning front left           | No      |
| Binary sensor  | Tire pressure warning front right          | No      |
| Binary sensor  | Tire pressure warning rear left            | No      |
| Binary sensor  | Tire pressure warning rear right           | No      |
| Binary sensor  | Trip charging                              | No      |
| Binary sensor  | User present                               | Yes     |
| Button         | Flash lights                               | Yes     |
| Button         | HomeLink                                   | Yes     |
| Button         | Honk horn                                  | Yes     |
| Button         | Keyless driving                            | Yes     |
| Button         | Play fart                                  | Yes     |
| Button         | Wake                                       | Yes     |
| Climate        | Cabin overheat protection                  | No      |
| Climate        | Climate                                    | Yes     |
| Cover          | Charge port door                           | Yes     |
| Cover          | Frunk                                      | Yes     |
| Cover          | Sunroof                                    | No      |
| Cover          | Trunk                                      | Yes     |
| Cover          | Vent windows                               | Yes     |
| Device tracker | Location                                   | Yes     |
| Device tracker | Route                                      | Yes     |
| Lock           | Charge cable lock                          | Yes     |
| Lock           | Lock                                       | Yes     |
| Media player   | Media player                               | Yes     |
| Number         | Charge current                             | Yes     |
| Number         | Charge limit                               | Yes     |
| Select         | Seat heater front left                     | Yes     |
| Select         | Seat heater front right                    | Yes     |
| Select         | Seat heater rear center                    | No      |
| Select         | Seat heater rear left                      | No      |
| Select         | Seat heater rear right                     | No      |
| Select         | Seat heater third row left                 | No      |
| Select         | Seat heater third row right                | No      |
| Select         | Steering wheel heater                      | Yes     |
| Sensor         | Battery level                              | Yes     |
| Sensor         | Battery range                              | Yes     |
| Sensor         | Charge cable                               | No      |
| Sensor         | Charge energy added                        | Yes     |
| Sensor         | Charge rate                                | Yes     |
| Sensor         | Charger current                            | Yes     |
| Sensor         | Charger power                              | Yes     |
| Sensor         | Charger voltage                            | Yes     |
| Sensor         | Charging                                   | Yes     |
| Sensor         | Destination                                | No      |
| Sensor         | Distance to arrival                        | Yes     |
| Sensor         | Driver temperature setting                 | No      |
| Sensor         | Estimate battery range                     | No      |
| Sensor         | Fast charger type                          | No      |
| Sensor         | Ideal battery range                        | No      |
| Sensor         | Inside temperature                         | Yes     |
| Sensor         | Odometer                                   | No      |
| Sensor         | Outside temperature                        | Yes     |
| Sensor         | Passenger temperature setting              | No      |
| Sensor         | Power                                      | No      |
| Sensor         | Shift state                                | No      |
| Sensor         | Speed                                      | No      |
| Sensor         | State of charge at arrival                 | No      |
| Sensor         | Time to arrival                            | Yes     |
| Sensor         | Time to full charge                        | Yes     |
| Sensor         | Tire pressure front left                   | No      |
| Sensor         | Tire pressure front right                  | No      |
| Sensor         | Tire pressure rear left                    | No      |
| Sensor         | Tire pressure rear right                   | No      |
| Sensor         | Traffic delay                              | No      |
| Sensor         | Usable battery level                       | No      |
| Switch         | Auto seat climate left                     | Yes     |
| Switch         | Auto seat climate right                    | Yes     |
| Switch         | Auto steering wheel heater                 | Yes     |
| Switch         | Charge                                     | Yes     |
| Switch         | Defrost                                    | Yes     |
| Switch         | Sentry mode                                | Yes     |
| Update         | Update                                     | Yes     |

### 能源站点

| Domain        | Name                           | Enabled |
|--------------|--------------------------------|---------|
| Binary sensor | Backup capable                 | Yes     |
| Binary sensor | Grid services active           | Yes     |
| Binary sensor | Grid services enabled          | Yes     |
| Binary sensor | Storm watch active             | Yes     |
| Number        | Backup reserve                 | Yes     |
| Number        | Off grid reserve               | Yes     |
| Select        | Allow export                   | Yes     |
| Select        | Operation mode                 | Yes     |
| Sensor        | Battery power                  | Yes     |
| Sensor        | Consumer imported from battery | No      |
| Sensor        | Consumer imported from generator| No      |
| Sensor        | Consumer imported from grid    | No      |
| Sensor        | Consumer imported from solar   | No      |
| Sensor        | Energy left                    | Yes     |
| Sensor        | Generator exported             | Yes     |
| Sensor        | Generator power                | No      |
| Sensor        | Grid exported                  | Yes     |
| Sensor        | Grid exported from battery     | No      |
| Sensor        | Grid exported from generator   | No      |
| Sensor        | Grid exported from solar       | No      |
| Sensor        | Grid imported                  | No      |
| Sensor        | Grid power                     | Yes     |
| Sensor        | Grid services exported         | No      |
| Sensor        | Grid services imported         | No      |
| Sensor        | Grid services power            | Yes     |
| Sensor        | Home usage                     | Yes     |
| Sensor        | Island status                  | Yes     |
| Sensor        | Load power                     | Yes     |
| Sensor        | Percentage charged             | Yes     |
| Sensor        | Solar exported                 | No      |
| Sensor        | Solar generated                | Yes     |
| Sensor        | Solar power                    | Yes     |
| Sensor        | Total pack energy              | No      |
| Sensor        | Version                        | Yes     |
| Sensor        | VPP backup reserve             | Yes     |
| Switch        | Allow charging from grid       | Yes     |
| Switch        | Storm watch                    | Yes     |

### 壁挂式充电连接器

| Domain | Name        | Enabled |
| ------ | ----------- | ------- |
| Sensor | Fault state | No      |
| Sensor | Power       | Yes     |
| Sensor | State       | Yes     |
| Sensor | Vehicle     | Yes     |

{% include integrations/actions.md %}

## Tesla Fleet 自动化示例

您可以使用导航动作，在您上车之前让您的汽车为行程做好准备。

对于有中途停靠点的行程，请使用 [Navigate to waypoints](/home-assistant/actions/tesla_fleet.navigate_to_waypoints/)，并按行程顺序提供 Google Place ID，最终目的地放在最后。

{% include docs/paste_yaml_tip.md %}

### 自动化：导航到您的下一个约会

在日历事件开始前半小时，将该事件的地点发送到汽车。

- **触发器**：Calendar：事件开始前 30 分钟
- **条件**：事件具有地点
- **动作**：Navigate to destination

{% details "YAML example for navigating to your next appointment" %}

{% example %}
automation: |
  alias: "Navigate to next appointment"
  triggers:
    - trigger: calendar
      entity_id: calendar.personal
      event: start
      offset: "-0:30:0"
  conditions:
    - condition: template
      value_template: "{{ trigger.calendar_event.location | default('', true) != '' }}"
  actions:
    - action: tesla_fleet.navigate_to_destination
      data:
        device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
        destination: "{{ trigger.calendar_event.location }}"
{% endexample %}

{% enddetails %}

### 自动化：离开工作地点时导航回家

当您离开工作地点区域时，将您的家庭位置发送到汽车。

- **触发器**：Zone：您离开工作地点区域
- **动作**：Navigate to coordinates

{% details "YAML example for navigating home when leaving work" %}

{% example %}
automation: |
  alias: "Navigate home when leaving work"
  triggers:
    - trigger: zone
      entity_id: person.alex
      zone: zone.work
      event: leave
  actions:
    - action: tesla_fleet.navigate_to_coordinates
      data:
        device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
        gps:
          latitude: "{{ state_attr('zone.home', 'latitude') }}"
          longitude: "{{ state_attr('zone.home', 'longitude') }}"
{% endexample %}

{% enddetails %}

## 车辆休眠

持续的 API {% term polling "polling 轮询" %} 会阻止大多数 2021 年之前制造的 Model S 和 Model X 车辆进入休眠状态。该 {% term integration %} 集成会在无活动后自动停止 {% term polling "polling 轮询" %} 这些车辆 15 分钟。您可以调用 `homeassistant.update_entity` {% term action %} 动作来强制 {% term polling "polling 轮询" %}，这会重置计时器。

{% note %} 上述范围之外制造的车辆不存在无法休眠的问题。 {% endnote %}

## 故障排除

### 在 Tesla Developer Dashboard 中选择 **Next** 后无法继续

#### 症状

在 Tesla Developer Dashboard 中配置 **Client Details** 时，选择 **Next** 无法进入下一步，且未显示任何验证错误。

#### 解决方法

Tesla 可能会拒绝某些源域名而不显示验证错误。据观察，`ddns.net` 主机名会被拒绝。如果您的源 URL 使用 `ddns.net`，请使用不以 `ddns.net` 结尾的其他主机名，或使用外部托管服务，例如 [FleetKey](https://fleetkey.net)。

- **设置错误**：验证您的公钥可在正确的 URL 访问，并且您已完成与 Tesla 的所有注册步骤
- **命令失败**：确保 Home Assistant 配置目录中存在 `tesla_fleet.key`，并通过 `https://tesla.com/_ak/YOUR_DOMAIN` 将您的公钥添加到车辆
- **{% term Integration %} 集成停止工作**：在 {% my integrations title="**Settings** > **Devices & services**" %} > **Tesla Fleet** 中使用重新配置选项
- **Access to this resource is not authorized**：检查您的 [Tesla Developer Dashboard](https://developer.tesla.com/dashboard)，确保您没有超出使用限额，并在需要时添加计费信息。在某些国家/地区，*Fart*（远程车载音箱）命令因其使用属于违法行为也会抛出此错误。

如果您的凭据出现错误，您可以在 {% my application_credentials title="Application Credentials" %} 用户界面中删除它们。

## 移除集成

{% include integrations/remove_device_service.md %}

- 移除该 {% term integration %} 集成不会删除您的 Tesla 开发者应用——如果不再需要，您可以从 [Tesla Developer Dashboard](https://developer.tesla.com/dashboard) 手动将其移除。
