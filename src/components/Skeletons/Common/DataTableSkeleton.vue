<template>

    <div class="datatable-table-wrapper">

        <!-- Header -->
        <div class="table-header row mx-0">

            <div class="col shimmer table-header-item"></div>
            <div class="col shimmer table-header-item"></div>
            <div class="col shimmer table-header-item"></div>
            <div class="col shimmer table-header-item"></div>
            <div class="col shimmer table-header-item"></div>

        </div>

        <!-- Rows -->
        <div class="table-row row mx-0 align-items-center" v-for="i in 6" :key="i">

            <div class="col">
                <div class="shimmer table-cell-sm"></div>
            </div>

            <div class="col">
                <div class="shimmer table-cell"></div>
            </div>

            <div class="col">
                <div class="shimmer table-cell"></div>
            </div>

            <div class="col">
                <div class="shimmer badge-skeleton"></div>
            </div>

            <div class="col">
                <div class="d-flex gap-2">
                    <div class="shimmer action-btn"></div>
                    <div class="shimmer action-btn"></div>
                </div>
            </div>

        </div>

        <div class="row align-items-center justify-content-between mt-4 px-2">
        
            <div class="col-md-2">
                <div class="shimmer pagination-btn"></div>
            </div>
        
            <div class="col-md-4 text-center">
                <div class="shimmer pagination-text"></div>
            </div>
        
            <div class="col-md-2 text-end">
                <div class="shimmer pagination-btn ms-auto"></div>
            </div>
        </div>
    </div>

</template>

<style scoped>
    .datatable-table-wrapper {
        margin-top: 25px;
        background: #fff;
        border-radius: 10px;
        padding: 20px;
        border: 1px solid #ececec;
    }

    .shimmer {
        background: linear-gradient(90deg,
                #eeeeee 25%,
                #f5f5f5 50%,
                #eeeeee 75%);

        background-size: 200% 100%;
        animation: shimmer 1.5s infinite linear;
        border-radius: 6px;
    }

    @keyframes shimmer {
        0% {
            background-position: 200% 0;
        }

        100% {
            background-position: -200% 0;
        }
    }

    .table-header {
        margin-bottom: 20px;
    }

    .table-header-item {
        height: 18px;
        margin-right: 10px;
    }

    .table-row {
        padding: 18px 0;
        border-bottom: 1px solid #f1f1f1;
    }

    .table-cell {
        width: 100%;
        height: 16px;
    }

    .table-cell-sm {
        width: 40px;
        height: 16px;
    }

    .badge-skeleton {
        width: 110px;
        height: 28px;
        border-radius: 30px;
    }

    .action-btn{
        width: 28px;
        height: 28px;
    }

    .pagination-btn{
        width: 100px;
        height: 38px;
    }

    .pagination-text{
        width: 220px;
        height: 18px;
        margin: auto;
    }
</style>