$(document).ready(function () {
  const currentHour = dayjs().hour();
  const hours = [9,10,11,12,13,14,15,16,17]; // 9AM to 5PM

  $('#currentDay').text(dayjs().format('dddd, MMMM D'));

  hours.forEach(hour => {
    const hourLabel = dayjs().hour(hour).format('h A');
    const timeBlock = $(`
      <div class="time-block row" data-hour="${hour}">
        <div class="hour col-md-2">${hourLabel}</div>
        <textarea class="description col-md-8"></textarea>
        <button class="saveBtn col-md-2">💾</button>
      </div>
    `);

    if (hour < currentHour) {
      timeBlock.find('textarea').addClass('past');
    } else if (hour === currentHour) {
      timeBlock.find('textarea').addClass('present');
    } else {
      timeBlock.find('textarea').addClass('future');
    }

    $('#time-blocks').append(timeBlock);
  });

  // Load from localStorage
  $('.time-block').each(function () {
    const hour = $(this).data('hour');
    const saved = localStorage.getItem(`hour-${hour}`);
    $(this).find('textarea').val(saved);
  });

  // Save to localStorage
  $('.saveBtn').on('click', function () {
    const block = $(this).closest('.time-block');
    const hour = block.data('hour');
    const text = block.find('textarea').val();
    localStorage.setItem(`hour-${hour}`, text);

    // Flash confirmation on button
    const originalText = $(this).text();
    $(this).text('✅');
    setTimeout(() => $(this).text(originalText), 1000);
  });

  $('#clearAll').on('click', function () {
    if (confirm("Are you sure you want to clear all tasks?")) {
        $('.description').val('');
        hours.forEach(hour => localStorage.removeItem(`hour-${hour}`));
    }
    });
});
