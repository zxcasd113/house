// 房产数据模型
class Property {
    constructor(id, title, price, address, area, rooms, bathrooms, description, imageUrl) {
        this.id = id;
        this.title = title;
        this.price = price;
        this.address = address;
        this.area = area;
        this.rooms = rooms;
        this.bathrooms = bathrooms;
        this.description = description;
        this.imageUrl = imageUrl || 'src/images/placeholder.jpg'; // 使用占位图片
    }
}

// 房产推荐系统
class PropertyRecommender {
    constructor() {
        this.properties = [];
        this.filteredProperties = [];
        this.init();
    }

    // 初始化系统
    init() {
        this.loadProperties();
        this.bindEvents();
        this.displayProperties(this.properties);
    }

    // 加载房产数据
    loadProperties() {
        // 这里加载模拟数据，实际应用中可以从API获取
        this.properties = [
            new Property(
                1,
                '现代简约两室',
                8500,
                '北京市朝阳区建国路88号',
                89,
                2,
                1,
                '采光充足，交通便利，周边配套设施齐全。',
                'src/images/property1.jpg'
            ),
            new Property(
                2,
                '豪华三室公寓',
                15000,
                '上海市浦东新区陆家嘴环路',
                150,
                3,
                2,
                '豪华装修，江景房，拎包入住。',
                'src/images/property2.jpg'
            ),
            new Property(
                3,
                '温馨一室一厅',
                4500,
                '广州市天河区珠江新城',
                65,
                1,
                1,
                '适合单身或情侣居住，精装修，家电齐全。',
                'src/images/property3.jpg'
            ),
            new Property(
                4,
                '学区房四室',
                22000,
                '深圳市南山区科技园',
                180,
                4,
                3,
                '顶级学区房，适合家庭居住，周边名校林立。',
                'src/images/property4.jpg'
            ),
            new Property(
                5,
                '复式 loft 公寓',
                12000,
                '杭州市西湖区文三路',
                120,
                2,
                2,
                '创意复式设计，适合年轻人，交通便利。',
                'src/images/property5.jpg'
            ),
            new Property(
                6,
                '别墅带花园',
                35000,
                '成都市锦江区天府大道',
                350,
                5,
                4,
                '豪华别墅，私家花园，高品质生活享受。',
                'src/images/property6.jpg'
            )
        ];
        this.filteredProperties = [...this.properties];
    }

    // 绑定事件监听
    bindEvents() {
        document.getElementById('filter-btn').addEventListener('click', () => {
            this.filterProperties();
        });

        document.getElementById('start-btn').addEventListener('click', () => {
            this.scrollToRecommendations();
        });
    }

    // 过滤房产
    filterProperties() {
        const priceRange = document.getElementById('price-range').value;
        const roomType = document.getElementById('room-type').value;
        const areaRange = document.getElementById('area').value;
        const location = document.getElementById('location').value;

        this.filteredProperties = this.properties.filter(property => {
            // 价格过滤
            if (priceRange !== 'all') {
                const [min, max] = priceRange.split('-').map(Number);
                if (max) {
                    if (!(property.price >= min && property.price <= max)) {
                        return false;
                    }
                } else if (min && property.price < min) {
                    return false;
                }
            }

            // 房间类型过滤
            if (roomType !== 'all') {
                if (roomType === '4+' && property.rooms < 4) {
                    return false;
                } else if (roomType !== '4+' && property.rooms != roomType) {
                    return false;
                }
            }

            // 面积过滤
            if (areaRange !== 'all') {
                const [min, max] = areaRange.split('-').map(Number);
                if (max) {
                    if (!(property.area >= min && property.area <= max)) {
                        return false;
                    }
                } else if (min && property.area < min) {
                    return false;
                }
            }

            // 地理位置过滤
            if (location !== 'all') {
                const address = property.address.toLowerCase();
                if (location === 'center' && !address.includes('中心') && !address.includes('建国') && !address.includes('人民路')) {
                    return false;
                } else if (location === 'suburb' && !address.includes('郊') && !address.includes('新区')) {
                    return false;
                } else if (location === 'business' && !address.includes('商业') && !address.includes('金融')) {
                    return false;
                } else if (location === 'school' && !address.includes('学') && !address.includes('校')) {
                    return false;
                }
            }

            return true;
        });

        this.displayProperties(this.filteredProperties);
    }

    // 显示房产列表
    displayProperties(properties) {
        const propertyList = document.getElementById('property-list');
        propertyList.innerHTML = '';

        if (properties.length === 0) {
            propertyList.innerHTML = '<p class="no-results">没有找到符合条件的房源，请尝试调整筛选条件。</p>';
            return;
        }

        properties.forEach(property => {
            const propertyCard = this.createPropertyCard(property);
            propertyList.appendChild(propertyCard);
        });
    }

    // 创建房产卡片
    createPropertyCard(property) {
        const card = document.createElement('div');
        card.className = 'property-card';

        card.innerHTML = `
            <img src="${property.imageUrl}" alt="${property.title}" class="property-image" onerror="this.src='src/images/placeholder.jpg';">
            <div class="property-info">
                <h3>${property.title}</h3>
                <div class="property-price">¥${property.price}/月</div>
                <div class="property-address">${property.address}</div>
                <div class="property-details">
                    <div class="property-feature">
                        <span>${property.area}㎡</span>
                        <span>面积</span>
                    </div>
                    <div class="property-feature">
                        <span>${property.rooms}室</span>
                        <span>户型</span>
                    </div>
                    <div class="property-feature">
                        <span>${property.bathrooms}卫</span>
                        <span>卫生间</span>
                    </div>
                </div>
                <div class="property-description">${property.description}</div>
                <button class="property-contact">联系看房</button>
            </div>
        `;

        // 添加点击事件到联系按钮
        card.querySelector('.property-contact').addEventListener('click', () => {
            this.contactProperty(property);
        });

        return card;
    }

    // 联系看房
    contactProperty(property) {
        alert(`已提交看房申请，我们会尽快联系您看房：${property.title}\n地址：${property.address}`);
    }

    // 滚动到推荐区域
    scrollToRecommendations() {
        const recommendationsSection = document.getElementById('recommendations');
        recommendationsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// 页面加载完成后初始化房产推荐系统
document.addEventListener('DOMContentLoaded', () => {
    new PropertyRecommender();
});