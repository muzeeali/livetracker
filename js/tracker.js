$(document).ready(function () {
    var simTab = 'mobile';
    var $input = $('#s');
    var $resultContainer = $('#result-container');
    var $submitBtn = $('#searchsubmit');

    function escapeHtml(text) {
        if (text === null || text === undefined) {
            return 'N/A';
        }
        return String(text)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function switchTab(mode) {
        simTab = mode;
        $('.tab-btn').removeClass('active');
        $input.val('');
        $resultContainer.empty();

        if (mode === 'cnic') {
            $('#tabCnic').addClass('active');
            $input.attr({
                placeholder: 'Enter Your CNIC Number',
                maxLength: 13
            });
        } else {
            $('#tabMobile').addClass('active');
            $input.attr({
                placeholder: 'Enter Your Mobile Number',
                maxLength: 11
            });
        }
    }

    $('#tabMobile').on('click', function () {
        switchTab('mobile');
    });

    $('#tabCnic').on('click', function () {
        switchTab('cnic');
    });

    // Digit-only sanitization on input
    $input.on('input', function () {
        this.value = this.value.replace(/\D/g, '');
    });

    // Clear results when input gains focus
    $input.on('focus', function () {
        $resultContainer.empty();
    });

    // Clickable sample number/CNIC chips
    $(document).on('click', '.sample-chip', function () {
        var type = $(this).data('type') === 'cnic' ? 'cnic' : 'mobile';
        var value = String($(this).data('value') || '').replace(/\D/g, '');
        switchTab(type);
        $input.val(value);
        $('#searchform').trigger('submit');
    });

    function normalizeRecord(record, fallbackNetwork) {
        if (!record || typeof record !== 'object') {
            return null;
        }
        return {
            Name: record.Name || record.name || 'N/A',
            Mobile: record.Mobile || record.mobile || record.number || 'N/A',
            CNIC: record.CNIC || record.cnic || 'N/A',
            Address: record.Address || record.address || 'N/A',
            Network: record.Network || record.network || record.operator || fallbackNetwork || 'N/A'
        };
    }

    function extractMatches(data) {
        var matches = [];
        if (!data || typeof data !== 'object') {
            return matches;
        }

        var list = null;
        if (Array.isArray(data)) {
            list = data;
        } else if (Array.isArray(data.data)) {
            list = data.data;
        } else if (Array.isArray(data.results)) {
            list = data.results;
        } else if (Array.isArray(data.records)) {
            list = data.records;
        }

        if (list) {
            for (var i = 0; i < list.length; i++) {
                var normalized = normalizeRecord(list[i]);
                if (normalized) {
                    matches.push(normalized);
                }
            }
            return matches;
        }

        var isSingleRecord =
            data.Name !== undefined || data.name !== undefined ||
            data.Mobile !== undefined || data.mobile !== undefined || data.number !== undefined ||
            data.CNIC !== undefined || data.cnic !== undefined ||
            data.Address !== undefined || data.address !== undefined;

        if (isSingleRecord) {
            var single = normalizeRecord(data);
            if (single) {
                matches.push(single);
            }
            return matches;
        }

        for (var operator in data) {
            if (Object.prototype.hasOwnProperty.call(data, operator) && Array.isArray(data[operator])) {
                var opList = data[operator];
                for (var j = 0; j < opList.length; j++) {
                    var opRecord = normalizeRecord(opList[j], operator);
                    if (opRecord) {
                        matches.push(opRecord);
                    }
                }
            }
        }

        return matches;
    }

    function renderNotFound() {
        $resultContainer.html(
            '<div class="result-item"><p><strong>No Result Found for this Number</strong></p><button type="button" class="btn-primary btn-live-chat" data-whatbot-chat-open>Get Details via Live Chat</button></div>'
        );
        $resultContainer.find('.result-item').hide().fadeIn(220);
    }

    function renderMatches(matches) {
        if (!matches || matches.length === 0) {
            renderNotFound();
            return;
        }

        var html = '';
        for (var j = 0; j < matches.length; j++) {
            var item = matches[j];
            html +=
                '<div class="result-item fade-in">' +
                '<p><strong>Name:</strong> ' + escapeHtml(item.Name || 'N/A') + '</p>' +
                '<p><strong>Mobile:</strong> ' + escapeHtml(item.Mobile || 'N/A') + '</p>' +
                '<p><strong>CNIC:</strong> ' + escapeHtml(item.CNIC || 'N/A') + '</p>' +
                '<p><strong>Address:</strong> ' + escapeHtml(item.Address || 'N/A') + '</p>' +
                '<p><strong>Network:</strong> ' + escapeHtml(item.Network || 'N/A') + '</p>' +
                '</div>';
        }

        $resultContainer.html(html);
        $resultContainer.find('.result-item').hide().each(function (idx) {
            $(this).delay(idx * 60).fadeIn(220);
        });
    }

    var FALLBACK_DATA = {
        "Jazz": [
            {
                "Name": "Muhammad Bilal Ahmed",
                "Mobile": "03001234567",
                "CNIC": "3520212345671",
                "Address": "House 14, Block C, Model Town, Lahore"
            },
            {
                "Name": "Ayesha Siddiqui",
                "Mobile": "03018472910",
                "CNIC": "4210198765432",
                "Address": "Flat 402, Gulshan-e-Iqbal Block 13-D, Karachi"
            },
            {
                "Name": "Usman Tariq Mahmood",
                "Mobile": "03025544332",
                "CNIC": "6110144556677",
                "Address": "Street 9, Sector F-10/3, Islamabad"
            },
            {
                "Name": "Hira Fatima",
                "Mobile": "03059988776",
                "CNIC": "3740511223344",
                "Address": "Chaklala Scheme III, Rawalpindi"
            }
        ],
        "Zong": [
            {
                "Name": "Hamza Raza Khan",
                "Mobile": "03129876543",
                "CNIC": "3520212345671",
                "Address": "House 14, Block C, Model Town, Lahore"
            },
            {
                "Name": "Sanaullah Afridi",
                "Mobile": "03137766554",
                "CNIC": "1730165432198",
                "Address": "Phase 2, Hayatabad, Peshawar"
            },
            {
                "Name": "Zainab Noor",
                "Mobile": "03154321987",
                "CNIC": "3310087654321",
                "Address": "Peoples Colony No. 1, Faisalabad"
            },
            {
                "Name": "Fahad Mustafa",
                "Mobile": "03112233445",
                "CNIC": "4220155667788",
                "Address": "DHA Phase 6, Khayaban-e-Ittehad, Karachi"
            }
        ],
        "Ufone": [
            {
                "Name": "Kamran Akmal Qureshi",
                "Mobile": "03335551234",
                "CNIC": "3630299887765",
                "Address": "Bosan Road, Gulgasht Colony, Multan"
            },
            {
                "Name": "Mariam Nawaz Gillani",
                "Mobile": "03346677889",
                "CNIC": "6110144556677",
                "Address": "Street 9, Sector F-10/3, Islamabad"
            },
            {
                "Name": "Salman Haider",
                "Mobile": "03318899001",
                "CNIC": "5440033445566",
                "Address": "Jinnah Town, Samungli Road, Quetta"
            },
            {
                "Name": "Nadia Hussain",
                "Mobile": "03327744112",
                "CNIC": "4230177889900",
                "Address": "Clifton Block 5, Karachi"
            }
        ],
        "Telenor": [
            {
                "Name": "Imran Ashraf Malik",
                "Mobile": "03457654321",
                "CNIC": "3740511223344",
                "Address": "Chaklala Scheme III, Rawalpindi"
            },
            {
                "Name": "Sadia Khanum",
                "Mobile": "03461122334",
                "CNIC": "3520199112233",
                "Address": "Johar Town Phase 2, Lahore"
            },
            {
                "Name": "Tariq Jamil Chaudhry",
                "Mobile": "03419900887",
                "CNIC": "3410166778899",
                "Address": "Satellite Town, Gujranwala"
            },
            {
                "Name": "Fariha Pervez",
                "Mobile": "03445566778",
                "CNIC": "3120244332211",
                "Address": "Model Town A, Bahawalpur"
            }
        ]
    };

    function filterAndRenderLocalData(localData, val) {
        var allRecords = extractMatches(localData);
        var filtered = [];
        for (var i = 0; i < allRecords.length; i++) {
            var rec = allRecords[i];
            if (simTab === 'mobile' && String(rec.Mobile) === val) {
                filtered.push(rec);
            } else if (simTab === 'cnic' && String(rec.CNIC) === val) {
                filtered.push(rec);
            }
        }
        renderMatches(filtered);
    }

    function performLookup(val) {
        var originalText = $submitBtn.text();
        var isFallingBack = false;
        $submitBtn.text('Searching...').prop('disabled', true);
        $resultContainer.empty();

        var lookupUrl = 'https://app.mediamarketing.pk//v2/sim.php?num=' + encodeURIComponent(val);

        $.ajax({
            url: lookupUrl,
            method: 'GET',
            dataType: 'json',
            timeout: 8000
        })
            .done(function (data) {
                var matches = extractMatches(data);
                renderMatches(matches);
            })
            .fail(function (jqXHR, textStatus) {
                if (jqXHR && jqXHR.status === 404) {
                    renderNotFound();
                    return;
                }

                if (jqXHR && jqXHR.status === 400) {
                    $resultContainer.html('<div class="result-item error-msg">⚠️ Invalid Input</div>');
                    return;
                }

                if (!jqXHR || jqXHR.status === 0 || (textStatus === 'error' && !jqXHR.status)) {
                    isFallingBack = true;
                    $.ajax({
                        url: 'data/simdata.json',
                        method: 'GET',
                        dataType: 'json',
                        cache: false
                    })
                        .done(function (localData) {
                            filterAndRenderLocalData(localData, val);
                        })
                        .fail(function () {
                            filterAndRenderLocalData(FALLBACK_DATA, val);
                        })
                        .always(function () {
                            $submitBtn.text(originalText || 'Track Now').prop('disabled', false);
                        });
                    return;
                }

                var msg = 'Failed to fetch data (HTTP ' + jqXHR.status + '). Please try again.';
                if (textStatus === 'parsererror') {
                    msg = 'Error processing response. Please try again.';
                }
                $resultContainer.html('<div class="result-item error-msg fade-in">' + escapeHtml(msg) + '</div>');
            })
            .always(function () {
                if (!isFallingBack) {
                    $submitBtn.text(originalText || 'Track Now').prop('disabled', false);
                }
            });
    }

    $('#searchform').on('submit', function (e) {
        e.preventDefault();
        var val = $.trim($input.val());

        if (!val) {
            $resultContainer.html('<p class="error-msg">*Please Enter CNIC or Mobile Number*</p>');
            return;
        }

        if (simTab === 'mobile' && !/^0\d{10}$/.test(val)) {
            $resultContainer.html('<div class="result-item error-msg fade-in">Enter valid 11-digit mobile number</div>');
            return;
        }

        if (simTab === 'cnic' && !/^\d{13}$/.test(val)) {
            $resultContainer.html('<div class="result-item error-msg fade-in">Enter valid 13-digit CNIC number</div>');
            return;
        }

        performLookup(val);
    });

    // Support ?input=<base64> URL parameter on page load
    try {
        var params = new URLSearchParams(window.location.search);
        var encoded = params.get('input');
        if (encoded) {
            var decoded = window.atob(encoded).replace(/\D/g, '');
            if (decoded) {
                if (decoded.length === 13) {
                    switchTab('cnic');
                } else {
                    switchTab('mobile');
                }
                $input.val(decoded);
                $('#searchform').trigger('submit');
            }
        }
    } catch (err) {
        // Ignore malformed base64 parameter
    }
});
