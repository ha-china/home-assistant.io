---
description: 在 Home Assistant 中设置人员追踪的说明。
ha_release: 0.88
ha_domain: person
related:
  - docs: /integrations/device_tracker/
    title: 设备追踪器
  - docs: /integrations/zone/
    title: 地理位置区域
---

**Person**（人员）{% term integration %} 集成允许将[设备追踪器](/home-assistant/integrations/device_tracker/)实体连接到一个或多个人员实体。你可以将人员实体与[地理位置区域](/home-assistant/integrations/zone/)结合使用，创建在有人进入或离开某个地点时作出反应的自动化。已连接设备追踪器的状态更新会设置人员的状态。当你使用多个设备追踪器时，人员的状态按以下顺序确定：

1. 如果连接了一个或多个[连接型追踪器](/home-assistant/integrations/device_tracker/#connection-trackers)，则使用最近更新的追踪器。
2. 如果存在[位置型追踪器](/home-assistant/integrations/device_tracker/#position-trackers)，则使用最近更新的追踪器。
3. 否则，使用状态为 `not_home` 的最新追踪器。

举例来说，假设你有三个追踪器：`tracker_gps`、`tracker_router` 和 `tracker_ble`。

1. 你在家，三个设备都显示状态 `home`。你的 Person 实体的状态将是 `home`，来源为 `tracker_router` 或 `tracker_ble`，取决于哪个最近更新过。
2. 你刚离开家。`tracker_gps` 显示状态 `not_home`，但另外两个追踪器显示状态 `home`（由于它们的 `consider_home` 设置，它们可能尚未更新，参见 [device_tracker](/home-assistant/integrations/device_tracker/)）。由于固定式追踪器具有优先级，你被视为 `home`。
3. 过了一段时间，两个固定式追踪器都显示状态 `not_home`。现在你的 Person 实体状态为 `not_home`，来源为 `tracker_gps`。
4. 当你离家在外时，你的 Home Assistant 实例重启了。在 `tracker_gps` 收到更新之前，你的状态将由固定式追踪器决定，因为重启后它们拥有最近的更新。状态将是 `not_home`。
5. 然后你进入了一个你定义为 `zone1` 的地理位置区域，`tracker_gps` 发送了更新，现在你的状态为 `zone1`，来源为 `tracker_gps`。
6. 你回到了家，你的移动设备已连接到路由器，但 `tracker_gps` 尚未更新。你的状态将是 `home`，来源为 `tracker_router`。
7. 在 `tracker_gps` 更新发生后，你的状态仍将是 `home`，来源为 `tracker_router` 或 `tracker_ble`，取决于哪个拥有最近的更新。

简而言之，当你在家时，你的位置首先由连接型追踪器（如果有）决定，然后由位置型追踪器决定。当你不在家时，你的位置首先由位置型追踪器决定，然后由连接型追踪器决定。

除了状态之外，人员还将拥有从来源设备追踪器复制的状态属性 `latitude`、`longitude`、`gps_accuracy` 和 `in_zones`。

你可以{% my people title="通过配置面板中的人员页面在 UI 中管理" %}人员，也可以在 {% term "`configuration.yaml`" %} 文件中通过 YAML 进行管理。

## 触发器

人员实体可与[进入地理位置区域](/home-assistant/triggers/zone.entered/)和[离开地理位置区域](/home-assistant/triggers/zone.left/)触发器配合使用，因此你可以在人员进入或离开某个地理位置区域时运行自动化。这对于在场的自动化非常有用，例如到家时开灯，或在有人离开某个地点时发送通知。

你还可以使用[状态改变触发器](/home-assistant/triggers/state/)来响应人员实体的状态，例如 `home`、`not_home` 或某个地理位置区域的名称。

## 向 Home Assistant 添加人员

如果你拥有管理员权限，你可以向 Home Assistant 添加其他人员并为他们创建用户账户。根据你授予他们的权限，他们可以在自己的设备上使用 Home Assistant、拥有自己的仪表盘，并被包含在自动化中。

1. 前往 {% my people title="**Settings** > **People**" %}，然后选择 **Add person**。
2. 输入他们的**姓名**。
3. 如果愿意，可以添加一张图片。
4. 决定他们是否应该能够登录。
   - 如果他们无法登录，他们将不会获得用户账户，也无法对 Home Assistant 做太多操作。
   - 例如，他们不能拥有自己的仪表盘。
   - 但他们仍然可以用于设备追踪、显示在地图上，并被包含在自动化中。
5. 如果他们可以登录，请开启 **Allow login**。
   - 如果存在尚未与人员关联的用户账户，将打开 **Select user account** 对话框。要使用其中一个账户，请选择它并继续执行第 6 步。更多信息请参阅[将现有用户账户关联到人员](#linking-an-existing-user-account-to-a-person)。要创建新账户，请选择 **Create a new username**。
   - 如果你选择 **Create a new username**，将打开 **Add user** 对话框，你可以在其中填写用户信息。
   - 检查用户名是否正确。Home Assistant 会根据人员姓名建议一个用户名，但两者不必完全相同。
     - 用户名必须为小写且不包含空格。详情请参阅[用户名格式](/home-assistant/docs/configuration/user-configuration/#username-format)。
     - 登录时需要用户名。
     - 人员姓名是显示在 UI 中的名称。
   - 输入密码，确认密码，并将其保存在安全的地方。
   - 定义他们是否应该只有**本地访问权限**。
     - 如果启用了此选项，当他们在你的网络之外（例如通过手机）时，将无法访问 Home Assistant。
   - 定义他们是否应该拥有**管理员**权限。
   - 选择 **Create** 以创建用户账户并返回人员对话框。
6. 如果你已经为[在场检测](/home-assistant/getting-started/presence-detection/)设置了设备，请选择属于此人员的设备。
7. 要保存该人员，请选择 **Add**。

### 向现有人员添加设备追踪器

如果你在创建人员之后设置了新的在场检测集成，请将新的设备追踪器添加到该人员。

1. 前往 {% my people title="**Settings** > **People**" %}，然后选择该人员。
2. 在 **Select the devices that belong to this person** 下，选择 **Add entity**。
3. 选择你要添加的设备追踪器实体。
4. 选择 **Save**。

### 将现有用户账户关联到人员

如果某人已经拥有用户账户，例如因为你是在 **Users** 标签页中创建的，你可以将该账户关联到人员。这样，该人员可以使用其现有的登录信息登录，而无需创建新的用户账户。

1. 前往 {% my people title="**Settings** > **People**" %}。
2. 选择该人员，或选择 **Add person** 创建新人员。
3. 开启 **Allow login**。
4. 在 **Select user account** 对话框中，选择用户账户。
   - 列表仅显示尚未与人员关联的用户账户。
   - 如果没有此类账户，将改为打开 **Add user** 对话框，以便你创建新账户。
5. 如果你正在添加新人员，请选择 **Add** 保存该人员。
   - 对于现有人员，用户账户会立即关联。

### 自定义人员的图片

要在前端上传图片，请打开人员页面，选择一个图片文件或将其拖放到输入框中，然后进行裁剪。

你也可以从你的用户配置文件中更改自己的图片和姓名。具体步骤请参阅[更改你的姓名和图片](/home-assistant/docs/configuration/user-configuration/#changing-your-name-and-picture)。

<lite-youtube videoid="rOlRnwaaT7Y" videotitle="Changing a profile picture" posterquality="maxresdefault"></lite-youtube>

有关 `www` 文件夹的更多信息，请参阅关于[托管文件](/home-assistant/integrations/http/#hosting-files)的文档。

## 通过 Home Assistant 配置面板配置 `person` 集成

此集成默认启用，除非你已从配置中禁用或移除了 [`default_config:`](/home-assistant/integrations/default_config/) 行。如果是这种情况，请通过在配置中添加以下内容来手动启用它：

```yaml
person:
```

## 通过 YAML 配置 `person` 集成

如果你更喜欢 YAML，也可以通过 {% term "`configuration.yaml`" %} 文件配置你的人员：

```yaml
# Example configuration.yaml entry
person:
  - name: Ada
    id: ada6789
    device_trackers:
      - device_tracker.ada
```

{% configuration %}
  id:
    description: 人员的唯一 ID。
    required: true
    type: string
  name:
    description: 人员的姓名。
    required: true
    type: string
  user_id:
    description: 该人员的 Home Assistant 用户账户的用户 ID。你可以在 **Settings** > **People** 的 **Users** 标签页中找到 `user_id`（也显示为 `ID`）。
    required: false
    type: string
  device_trackers:
    description: 要追踪的设备追踪器实体 ID 列表。它们将代表该人员的状态。
    required: false
    type: [string, list]
{% endconfiguration %}

下面是一个扩展示例：

```yaml
# Example configuration.yaml entry
person:
  - name: Ada
    id: ada6789
    device_trackers:
      - device_tracker.ada
  - name: Stacey
    id: stacey12345
    user_id: 12345678912345678912345678912345
    device_trackers:
      - device_tracker.stacey
      - device_tracker.beacon
```

如果你更改了 YAML，可以通过调用 `person.reload` 动作来重新加载它。

{% include integrations/actions.md %}
