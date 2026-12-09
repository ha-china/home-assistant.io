## 网络存储

您可以配置网络文件系统（NFS）和 Samba/Windows（CIFS）目标，以便在 Home Assistant 和应用中使用。
要列出当前已连接的所有网络存储，请在 UI 中前往 {% my storage title="**Settings** > **System** > **Storage**" %}。

<p class='img'>
  <picture>
    <source srcset="/home-assistant/images/screenshots/network-storage/list_dark.png" media="(prefers-color-scheme: dark)">
    <img src="/home-assistant/images/screenshots/network-storage/list_light.png">
  </picture>
  存储面板中网络共享列表的截图。
</p>

### 添加新的网络存储

1. 前往 {% my storage title="**Settings** > **System** > **Storage**" %}。
2. 选择 **添加存储**。
3. 输入您的网络存储的详细信息。有关每个选项的说明，请参阅[网络存储配置](#network-storage-configuration)。
4. 选择 **连接**。
   - 如果连接到 Samba/Windows（CIFS）共享失败，会出现 **Samba/Windows（CIFS）版本** 选项。如果您的存储服务器仅支持较旧的版本，请选择该版本，然后再次选择 **连接**。

<p class='img'>
  <picture>
    <source srcset="/home-assistant/images/screenshots/network-storage/connect_dark.png" media="(prefers-color-scheme: dark)">
    <img src="/home-assistant/images/screenshots/network-storage/connect_light.png">
  </picture>
  连接新网络存储的截图。
</p>

#### 网络存储配置

{% configuration_basic "hassio.network_share" %}
名称:
  description: 系统上网络存储文件夹的名称。名称只能包含字母、数字和下划线。
用途:
  description: 选择您希望如何使用该存储。有关选项，请参阅[用途类型](#usage-types)。
类型:
  description: 存储的类型。对于网络存储，请选择 **Samba/Windows（CIFS）** 或 **网络文件系统（NFS）**。
服务器:
  description: 存储服务器的 IP 地址或主机名。
"[NFS]<sup>1</sup> 远程共享路径":
  description: 用于连接到远程存储服务器的路径。
"[CIFS]<sup>2</sup> Samba/Windows（CIFS）版本":
  description: "要使用的 CIFS 协议版本。仅当连接失败，或网络存储已在使用较旧版本时，才会显示此选项。除非您的存储服务器仅支持较旧的版本，否则请保持 **自动（2.1+）**。否则请选择 **旧版（2.0）** 或 **旧版（1.0）**。较旧的版本安全性较低。"
"[CIFS]<sup>2</sup> 远程共享":
  description: 存储服务器上共享的名称。
"[CIFS]<sup>2</sup> 用户名":
  description: "可选。连接到存储服务器时使用的用户名。域账户请使用用户主体名称（User Principal Name）。例如：`user@domain.com`。"
"[CIFS]<sup>2</sup> 密码":
  description: 可选。连接到存储服务器时使用的密码。
{% endconfiguration_basic %}

<sup>1</sup> _前缀为 `[NFS]` 的选项仅适用于 NFS 目标。_<br>
<sup>2</sup> _前缀为 `[CIFS]` 的选项仅适用于 CIFS 目标。_<br>

##### 用途类型

{% configuration_basic "hassio.network_share.usage" %}
备份:
  description: 该存储将成为备份位置。您可以在 **备份** 页面上为自动备份和手动备份选择它。您添加的第一个具有此用途的存储将成为默认本地备份位置。详情请参阅[默认本地备份位置](#default-local-backup-location)。
媒体:
  description: 将在 `/media` 下创建一个以您为存储命名的名称命名的新目录。Home Assistant 和应用可以访问此目录。
共享:
  description: 将在 `/share` 下创建一个以您为存储命名的名称命名的新目录。Home Assistant 和应用可以访问此目录。
{% endconfiguration_basic %}

### 默认本地备份位置

默认情况下，您添加的第一个具有 **备份** 用途的存储将成为您的默认本地备份位置。它可以是网络存储或本地磁盘。

默认本地备份位置用于没有指定自身位置的备份。这适用于以下备份：

- Home Assistant 在更新应用之前创建的备份。
- 如果您尚未设置自动备份，Home Assistant 在更新 Home Assistant Core 或 Home Assistant Operating System 之前创建的备份。如果已设置，这些备份将存储在您的自动备份所在的位置。
- 您使用 [**创建完整备份**](/home-assistant/actions/hassio.backup_full/) 或 [**创建部分备份**](/home-assistant/actions/hassio.backup_partial/) 动作创建的备份（如果您将 **位置** 留空）。这包括自动化使用这些动作创建的备份。
- 您在命令行上使用 `ha backups new` 创建的备份（如果您不使用 `--location` 选项）。
- `ha core update --backup` 和 `ha apps update --backup` 在更新之前创建的备份。

您在 **备份** 页面上创建的备份（包括自动备份）将存储在您在该页面选择的位置。详情请参阅[定义备份位置](/home-assistant/common-tasks/general/#defining-backup-locations)。

### 更改默认本地备份位置

要更改默认本地备份位置，请按照以下步骤操作：

1. 前往 {% my backup title="**Settings** > **System** > **Backups**" %}。
2. 选择 **配置备份设置**。
3. 在右上角，选择三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **更改默认动作位置**。
4. 在 **默认位置** 下，选择您要使用的存储，然后选择 **保存**。
   - 如果没有看到您的存储，请检查您是否以 **备份** 用途添加了它。列表仅显示具有此用途的存储。
   - 要将这些备份重新存储在系统本身上，请选择 **使用数据盘进行备份**。

## 本地磁盘存储

您还可以添加连接到系统的磁盘（例如内置硬盘或 USB 驱动器），并将其用于媒体、共享文件或备份。Home Assistant 会挂载该磁盘，并在重启后重新连接它。

磁盘必须已经完成格式化。支持以下文件系统：

- ext4、ext3 和 ext2
- FAT 和 FAT32，显示为 `vfat`
- exFAT
- NTFS
- Btrfs
- F2FS（需要 {% term "Home Assistant Operating System" %} 18.3 或更高版本）

Home Assistant 不会为您格式化磁盘。如果您的磁盘使用其他文件系统，请先在计算机上对其进行格式化。

### 添加本地磁盘

1. 在 UI 中前往 {% my storage title="**Settings** > **System** > **Storage**" %}。
2. 选择 **添加存储**。
3. 对于 **类型**，选择 **本地磁盘**。
4. 填写磁盘的其余信息。
5. 选择 **连接**。

#### 本地磁盘配置

{% configuration_basic "hassio.local_disk" %}
名称:
  description: 这是将用于系统上已挂载目录的名称。
用途:
  description: 选择您希望如何使用该磁盘。有关选项，请参阅[用途类型](#usage-types)。
磁盘:
  description: 您要使用的磁盘。已被使用或属于 Home Assistant 的磁盘不会列出。如果在此对话框打开时连接磁盘，请关闭对话框并重新打开以查看该磁盘。
只读:
  description: Home Assistant 从磁盘读取数据，但从不写入。写保护的磁盘只能以只读方式添加。备份存储不能为只读。
{% endconfiguration_basic %}

### 保持本地磁盘连接

Home Assistant 通过文件系统标识符（而不是诸如 `/dev/sda1` 之类的设备名称）来记住磁盘。设备名称在重启后或移动驱动器后可能会改变，因此无论哪种情况，您的存储都能继续工作。

如果磁盘断开连接，或在系统启动时缺失，Home Assistant 会在 {% my repairs title="**Settings** > **System** > **Repairs**" %} 创建一个修复问题。在磁盘断开连接期间，任何使用该磁盘文件夹的操作都会收到错误，而不会写入内部存储。

重新连接磁盘后，Home Assistant 可能需要最多 15 分钟才能重新挂载它，之后修复问题会自行清除。要立即挂载磁盘，请打开该修复问题并选择 **重新加载**。如果磁盘使用 Btrfs，并且您在修复问题出现之前重新连接了它，请重启系统以再次使用该磁盘。

如果您不再想使用该磁盘，请打开该修复问题并选择 **移除**。
