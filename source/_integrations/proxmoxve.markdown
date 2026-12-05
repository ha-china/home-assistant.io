---
description: 在 Home Assistant 中访问您的 ProxmoxVE 实例。
ha_release: 0.103
ha_domain: proxmoxve
related:
  - docs: /docs/configuration/
    title: 配置文件
---

[Proxmox VE](https://www.proxmox.com/en/) 是一个开源的服务器虚拟化环境。此集成让您可以在 Home Assistant 中监控您的 Proxmox VE 节点、虚拟机和容器，并公开控制操作（如果您的 Proxmox 权限允许）。

## 支持的设备

此集成已在最新版本的 Proxmox VE（目前为 Proxmox VE 9）上进行了测试，包括独立节点和集群。更早的版本也应该可以工作，因为该集成使用的是自 Proxmox VE 2.0 起就提供的 Proxmox VE API。某些功能需要更新的版本。详情请参阅[已知限制](#known-limitations)。

## 前提条件

{% important %}
要在 Home Assistant 中看到实体（entity），您需要在 Proxmox VE 中至少有一个节点，且该节点上至少有一台虚拟机或容器。

在设置此集成之前，请确保您已创建一个具有正确权限的 Proxmox VE 用户。请参阅 [Proxmox 权限](#proxmox-permissions)。
{% endimportant %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
Authentication Method:
  description: "Proxmox 的身份验证来源。默认为 `PAM`。对于专用的 Home Assistant 账户，我们建议使用内置的 Proxmox VE realm 并选择 `PVE`（请参阅 [Proxmox 权限](#proxmox-permissions)）。"
Host:
  description: "您的 Proxmox VE 服务器的主机名或 IP 地址。例如：`pve.mydomain.local` 或 `10.20.30.40`。"
Port:
  description: "连接到 Proxmox 的端口。默认为 `8006`。"
Username:
  description: "用于身份验证的已配置用户。例如：`hass`。"
Verify SSL certificate:
  description: "检查您的 Proxmox VE 服务器的 TLS 证书是否有效。Proxmox VE 默认使用自签名证书。如果您尚未在服务器上安装受信任的证书，请关闭此选项。"
API token:
  description: "启用以使用 API 令牌，或保持禁用以使用密码进行身份验证。"
Password:
  description: "使用密码身份验证时：与用户名关联的密码。"
Token ID:
  description: "使用 API 令牌时：创建 API 令牌时为其指定的名称。"
Token Secret:
  description: "使用 API 令牌时：为 API 令牌生成的密钥。"
Realm:
  description: "仅当您为**Authentication Method**字段选择 Other 选项时才需要：输入 Proxmox 中定义的 realm 名称。"
{% endconfiguration_basic %}


## Proxmox 权限

要将 Proxmox VE 与 Home Assistant 一起使用，首先需要在 Proxmox 中创建一个专用用户，并仅授予 Home Assistant 所需的权限。以下段落将指导您完成 Proxmox 配置。首先，决定使用哪个身份验证 realm。如果 Home Assistant 在设置过程中显示**Authentication Method**，请选择匹配的 realm。

只要您拥有有效的凭据（如用户名和密码或 API 令牌），就可以使用任何 realm：

- **PAM**：复用 Proxmox 节点上现有的 Linux 用户。
- **PVE**：创建仅限 Proxmox 的用户（推荐）。
- **Other**：LDAP、AD、OpenID Connect 或自定义 realm。如果您选择**Other**，则必须在设置过程中手动输入 realm 名称。详情请参阅 [Proxmox User Management](https://pve.proxmox.com/wiki/User_Management) 文档中的 Authentication Realms 部分。

使用密码身份验证时，Home Assistant 将使用 username@realm 格式。在 UI 中，您通常只需输入用户名部分。

{% important %}
出于安全考虑，请为 Home Assistant 创建一个专用的 Proxmox VE 用户，并仅授予最低要求的权限。我们建议避免使用 root 账户。
{% endimportant %}

### 选择合适的角色

Home Assistant 只会创建您的 Proxmox VE 用户拥有相应权限的实体。您需要的权限取决于您想做什么：

- 监控节点、虚拟机、容器和存储：`PVEAuditor` 角色。
- 启动、停止和重启虚拟机和容器：`VM.PowerMgmt`，包含在 `PVEVMUser` 角色中。
- 创建快照：`VM.Snapshot`，包含在 `PVEVMAdmin` 角色中。
- 重启和关闭节点：`Sys.PowerMgmt`。
- 显示节点的更新：`Sys.Modify`。

使用 `PVEVMUser` 或 `PVEVMAdmin` 时，节点只显示其**Status**传感器和**Status**二进制传感器。其他节点实体需要 `Sys.Audit`，因此要完整监控节点，请将这些角色与 `PVEAuditor` 一起分配。`Sys.PowerMgmt` 和 `Sys.Modify` 仅包含在 `Administrator` 角色中。要在不拥有完全访问权限的情况下使用它们，请创建一个仅包含所需权限的自定义角色。

### 创建 Home Assistant 组

在创建用户之前，您需要为该用户创建一个组。
权限可以应用于组（Group）或角色（Role）。

{% details "Group instructions" %}

1. 选择**Datacenter**。
2. 打开**Permissions**并选择**Groups**。
3. 选择所有现有组上方的**Create**按钮。
4. 为新组命名（例如，`HomeAssistant`）。
5. 确认**Create**。

{% enddetails %}

### 为所有资产添加组权限

将您选择的角色分配给根路径（**/**）上的组，使其应用于所有节点、虚拟机和容器。

{% details "Permissions instructions" %}

1. 选择**Datacenter**。
2. 选择**Permissions**。
3. 打开**Add**并选择**Group Permission**。
4. 对于**Path**，选择**/**。
5. 对于**Group**，选择您的 Home Assistant 组（`HomeAssistant`）。
6. 对于**Role**，选择您想使用的角色，例如**PVEAuditor**（仅监控）。
7. 确保勾选**Propagate**。
8. 确认**Create**。
9. 要添加其他角色，例如**PVEVMUser**，请重复这些步骤。

{% enddetails %}

### 为 Home Assistant 创建用户

使用 `PVE` realm 有助于将账户限制为仅 API 访问，而不是 Linux 系统身份验证和远程（SSH）命令行访问。

{% important %}
如果您计划使用 `PVE` realm，请确保在创建用户时选择它。
{% endimportant %}

{% details "User instructions" %}

1. 选择**Datacenter**。
2. 打开**Permissions**并选择**Users**。
3. 选择**Add**。
4. 输入用户名（例如，`hass`）。您无需添加 realm，只需输入用户名。
5. 将 realm 设置为**Proxmox VE authentication server**（对应 `PVE`）（或**Linux PAM standard authentication**（对应 `PAM`））。
6. 输入一个安全的密码（它可以很复杂，因为您只需将其复制/粘贴到 Home Assistant 配置中）。
7. 选择刚创建的组（`HomeAssistant`）以授予 Proxmox 访问权限。
8. 确保**Enabled**已勾选，且**Expire**设置为"never"（例如，留空）。
9. 确认**Add**。

{% enddetails %}

### API 令牌

可选：您可以使用 API 令牌而不是密码进行身份验证。这是推荐的做法，因为它为 Home Assistant 提供了一个独立的、可撤销的凭据，并避免将您的 Proxmox 密码存储在 Home Assistant 中。要将令牌限制为仅 Home Assistant 所需的权限，请确保启用权限分离（privilege separation）并分配特定于令牌的权限。

{% details "API token instructions" %}

要创建令牌：

1. 选择**Datacenter**。
2. 打开**Permissions**并选择**API tokens**。
3. 选择**Add**。
4. 选择令牌所属的**User**。
5. 输入**Token ID**（例如 `hass`）。这是您在配置过程中作为**Token ID**输入的值。
6. 选择是否启用**Privilege Separation**。

   - 勾选：您可以为令牌分配特定权限。
   - 未勾选：令牌继承该用户的所有权限。
7. （可选）设置**Expire**日期。当令牌过期时，您需要重新进行身份验证。
8. 选择**Add**。
9. 复制对话框中显示的**Secret**。它只会显示一次，因此请在配置时使用它或将其安全保存。
10. 完成后关闭对话框。

{% enddetails %}

## 支持的功能

此集成为每个节点、虚拟机、容器和存储创建一个设备（device），并自动添加新设备。每个设备页面都会链接到 Proxmox VE Web 界面中的相应页面。

某些实体默认未启用。您可以从设备页面启用它们。

### 传感器

- **CPU usage**：节点/虚拟机/LXC 的 CPU 使用率百分比。
- **Max CPU**：节点/虚拟机/LXC 的 CPU 数量。
- **Disk usage**和**Max disk usage**：节点/虚拟机/LXC 的已用磁盘空间和总磁盘空间。
- **Memory usage**和**Memory usage percentage**：节点/虚拟机/LXC 的已用内存量以及内存使用百分比。
- **Max memory usage**：节点/虚拟机/LXC 的总内存量。
- **Network input**和**Network output**：自虚拟机/LXC 启动以来的传入和传出网络流量。
- **Status**（节点）：显示节点是**Online**还是**Offline**。
- **Status**（虚拟机/LXC）：显示虚拟机/LXC 是**Running**、**Stopped**还是**Suspended**。
- **Uptime**：节点/虚拟机/LXC 自启动以来的运行时间。
- **Last backup**和**Backup duration**：节点上最后一次备份的时间和持续时间。如果不存在备份，则显示**Unknown**。
- **Used storage**：存储上已使用的空间。
- **Available storage**：存储上的可用空间。
- **Total storage**：存储的总大小。
- **Storage usage percentage**：存储的使用百分比。

### 二进制传感器

- **Backup status**：用于节点。如果最后一次备份不成功（例如失败或被取消），则显示**Problem**；如果备份成功或不存在备份，则显示**OK**。
- **Status**：用于每个节点/虚拟机/LXC。如果节点在线或虚拟机/LXC 正在运行，则显示**Running**；对于任何其他状态，则显示**Not running**。
- **Storage active**：用于每个存储。如果存储在节点上可用，则显示**Active**；否则显示**Inactive**。
- **Storage enabled**：用于每个存储。如果存储在 Proxmox VE 中已启用，则显示**Enabled**；否则显示**Disabled**。
- **Storage shared**：用于每个存储。如果存储在集群中的节点之间共享，则显示**Shared**；如果它仅属于单个节点，则显示**Not shared**。

### 按钮

只有当 Proxmox VE 用户拥有所需权限时才会创建按钮（请参阅[选择合适的角色](#choose-the-right-role)）。

- **Create snapshot**：创建虚拟机/LXC 的快照。
- **Start**：启动虚拟机/LXC。
- **Start all**：启动节点上已知的所有虚拟机和 LXC。
- **Stop**：立即停止虚拟机/LXC。
- **Stop all**：停止节点上已知的所有虚拟机和 LXC。
- **Suspend all**：挂起节点上的所有虚拟机。
- **Restart**：重启节点/虚拟机/LXC。
- **Shut down**：关闭节点/虚拟机。
- **Pause**：暂停虚拟机；仅适用于虚拟机。
- **Suspend**：将虚拟机挂起到磁盘（休眠）；仅适用于虚拟机。
- **Resume**：恢复已暂停的虚拟机；仅适用于虚拟机。
- **Reset**：重置虚拟机；仅适用于虚拟机。

{% note %}
**Restart**和**Shut down**会干净地关闭系统。**Restart**会先关闭虚拟机或 LXC，然后再次启动它。对虚拟机执行**Shut down**会向客户操作系统发送 ACPI 关机事件。在节点上，这些按钮会重启或关闭主机。
**Stop**会立即结束正在运行的虚拟机或 LXC。这就像拔掉正在运行的计算机的电源插头，可能会损坏数据。
{% endnote %}

### 更新

对于 Proxmox VE 环境中的每个节点，更新实体会显示该节点是否为最新版本，或者是否有新版本可用，包括所有待处理的软件包更新。

## 使用场景

- 在仪表盘（dashboard）上一目了然地查看您的节点、虚拟机和容器是否正在运行，以及它们使用了多少 CPU 和内存。
- 当存储即将满载，或虚拟机或容器内存不足时收到通知。
- 当备份失败，或节点有可用更新时收到通知。
- 当您的不间断电源（UPS）切换到电池时关闭非必要的虚拟机，并在电力恢复后重新启动它们。
- 仅在需要时启动虚拟机（例如游戏服务器），并在夜间将其关闭。
- 按计划为虚拟机或容器创建快照，以便在出现问题时可以回退到较早的状态。

## 数据更新

数据每 60 秒从设备{% term polling polled %}一次。

## Proxmox VE 自动化示例

### 自动化：虚拟机离线警报

此示例自动化将在关键虚拟机离线超过合理时间时向您发出警报。

{% example %}
automation: |
  alias: "Proxmox Database VM Offline Alert"
  triggers:
    - trigger: state
      entity_id: binary_sensor.databaseserver_status
      from: "on"
      to: "off"
      for:
        minutes: 15
  actions:
    - action: notify.send_message
      metadata: {}
      data:
        message: "The Database Server VM has been offline for over 15 minutes."
      target:
        entity_id: notify.notifier
{% endexample %}

### 自动化：备份失败警报

此示例自动化在节点上最后一次备份不成功时向您发出警报。它使用**Backup status**二进制传感器，该传感器默认未启用。

{% example %}
automation: |
  alias: "Proxmox backup failed"
  triggers:
    - trigger: state
      entity_id: binary_sensor.pve1_backup_status
      to: "on"
  actions:
    - action: notify.send_message
      data:
        message: "The last backup on Proxmox node pve1 has failed."
      target:
        entity_id: notify.notifier
{% endexample %}

### 自动化：虚拟机的每周快照

此示例自动化每周日晚上为虚拟机创建一个快照，以便在出现问题时可以回退到较早的状态。

{% example %}
automation: |
  alias: "Proxmox weekly snapshot of database VM"
  triggers:
    - trigger: time
      at: "03:00:00"
      weekday: sun
  actions:
    - action: button.press
      target:
        entity_id: button.databaseserver_create_snapshot
{% endexample %}

{% caution %}
Home Assistant 不会删除快照。每次自动化运行时，它都会添加一个新快照，命名为 `homeassistant_snapshot_` 后跟 UTC 日期和时间。快照会占用虚拟机存储上的空间，因此请定期在 Proxmox VE 中删除旧快照：选择虚拟机，打开**Snapshots**，选择快照，然后选择**Remove**。
{% endcaution %}

## 已知限制

- 此集成连接到单个主机。在集群中，所有节点都通过该主机报告，但如果该主机宕机，所有实体都将变为不可用。
- 对于离线的节点，无法获取任何虚拟机、容器、存储、备份或更新数据。
- 备份实体仅反映节点最近一次的备份（`vzdump`）任务。
- 更新实体仅显示待处理的更新；安装它们必须在 Proxmox VE 中完成。
- 使用**Create snapshot**按钮创建的快照不会自动删除。虚拟机快照不包含 RAM 状态。
- 并非所有存储类型和数据都可以通过 Proxmox VE API 完全获取。
- **Suspend all**按钮需要 Proxmox VE 8.1 或更高版本。
- 使用 API 令牌进行身份验证需要 Proxmox VE 6.2 或更高版本。

## 故障排除

{% details "Buttons, node sensors, or the update entity are missing" %}

Home Assistant 只会创建您的 Proxmox VE 用户拥有相应权限的实体。例如，仅拥有 `PVEVMUser` 角色时，节点只显示其**Status**传感器和**Status**二进制传感器。

1. 将您的用户权限与[选择合适的角色](#choose-the-right-role)进行对照，并在 Proxmox VE 中添加缺失的权限。
2. Home Assistant 在集成启动时读取权限。前往 {% my integrations title="**Settings** > **Devices & services**" %}，选择**Proxmox VE**，然后重新加载此集成。

{% enddetails %}

### 诊断数据

如果您需要创建 issue 来报告错误或想检查诊断数据，请使用以下步骤获取诊断信息：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}，并选择您的集成和设备。
2. 在集成条目上，选择 {% icon "mdi:dots-vertical" %}。
   - 然后，选择**Download diagnostics**，将下载一个 JSON 文件。
3. 您可以检查下载的文件，或者在需要时将其上传到您的 issue 报告中。

## 移除集成

此集成遵循标准的集成移除流程。在 Home Assistant 中无需额外步骤。请记得清理您的 Proxmox 权限。

{% include integrations/remove_device_service.md %}
