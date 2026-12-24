$(function () {
    const $list = $('#snowpark-event-list');

    if (!$list.length) return;

    const isMobile = $list.hasClass('thumb-img-list');

    const API_URL = '/api/board/event';
    const DETAIL_URL = (isMobile ? '/m' : '') + '/page/pyeongchang/board/event/';
    const IMAGE_URL = '/api/attach/view/event/';
    const TARGET_TAG = '#스노우파크';
    const PAGE_SIZE = isMobile ? 6 : 10;

    async function getEvents() {
        const events = [];
        const seen = new Set();

        for (let page = 1; page <= 100; page++) {
            const response = await $.ajax({
                url: API_URL,
                type: 'GET',
                dataType: 'json',
                cache: false,
                timeout: 10000,
                data: {
                    q: JSON.stringify({bsu: 'PP'}),
                    page: page,
                    size: PAGE_SIZE
                }
            });

            if (!Array.isArray(response)) {
                throw new Error('Invalid event response');
            }

            let added = 0;

            response.forEach(function (item) {
                const id = String(item.boardNo || '');

                if (!id || seen.has(id)) return;

                seen.add(id);
                events.push(item);
                added++;
            });

            if (response.length !== PAGE_SIZE || added === 0) {
                return events;
            }
        }

        throw new Error('Event pagination limit exceeded');
    }

    function getTags(tagNm) {
        return (tagNm || '')
            .split(',')
            .map(tag => tag.trim())
            .filter(tag => tag.length > 1);
    }

    function formatDate(value) {
        if (!value) return '';

        const date = String(value);

        if (!/^\d{8}$/.test(date)) return '';

        const year = date.substring(0, 4);
        const month = date.substring(4, 6);
        const day = date.substring(6, 8);

        const week = ['일', '월', '화', '수', '목', '금', '토'];

        const dayOfWeek = new Date(
            Date.UTC(Number(year), Number(month) - 1, Number(day))
        ).getUTCDay();

        return `${year}년 ${month}월 ${day}일 (${week[dayOfWeek]})`;
    }

    function createItem(item) {
        const id = encodeURIComponent(item.boardNo);

        const $item = $('<li>', {
            class: 'item'
        });

        const $link = $('<a>', {
            class: isMobile ? 'link' : 'full-link',
            href: DETAIL_URL + id
        }).appendTo($item);

        const $thumb = $('<div>', {
            class: 'thumb'
        }).appendTo($link);

        const version = item.updtDttm
            ? '?v=' + encodeURIComponent(item.updtDttm)
            : '';

        const imageUrl = IMAGE_URL + id +
            (isMobile ? '/thumbs_m/' : '/thumbs_p/') + version;

        if (isMobile) {
            $thumb.css({
                'background-position': '50% center',
                'background-image': `url("${imageUrl}")`
            });
        } else {
            $('<img>', {
                src: imageUrl,
                alt: '',
                loading: 'lazy'
            }).appendTo($thumb);
        }

        const $info = $('<div>', {
            class: 'info'
        }).appendTo($link);

        if (item.labelNm && item.labelNm.trim()) {
            $('<span>', {
                class: 'title-label',
                text: item.labelNm
            }).css(
                'background-color',
                item.labelColorVal || '#f7441b'
            ).appendTo($info);
        }

        $('<div>', {
            class: 'title',
            text: item.title
        }).appendTo($info);

        $('<div>', {
            class: isMobile ? 'con' : 'desc',
            text: (
                formatDate(item.hmpgVwFromDate) + ' ~ ' +
                formatDate(item.hmpgVwToDate)
            ).trim()
        }).appendTo($info);

        const $tags = $('<div>', {
            class: 'tag-list'
        }).appendTo($info);

        getTags(item.tagNm).forEach(function (tag) {
            $('<span>', {
                class: 'tag',
                text: tag
            }).appendTo($tags);
        });

        return $item;
    }

    async function loadEvents() {
        $list.empty().append(
            $('<li>', {
                class: 'no-item',
                text: '조회 중입니다.'
            })
        );

        try {
            const events = await getEvents();

            const filtered = events.filter(function (item) {
                return item.delYn === 'N' &&
                    item.procStatCd === 'Y' &&
                    getTags(item.tagNm).includes(TARGET_TAG);
            });

            $list.empty();

            if (!filtered.length) {
                $list.append(
                    $('<li>', {
                        class: 'no-item',
                        text: '이벤트 내역이 없습니다.'
                    })
                );
                return;
            }

            filtered.forEach(function (item) {
                $list.append(createItem(item));
            });

        } catch (error) {
            $list.empty().append(
                $('<li>', {
                    class: 'no-item',
                    text: '이벤트 정보를 불러오지 못했습니다.'
                })
            );

            console.error('Snowpark event:', error);
        }
    }

    loadEvents();
});