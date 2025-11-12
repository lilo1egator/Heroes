import { useDispatch, useSelector } from "react-redux";
import { useHttp } from "../../hooks/http.hook";

import { fetchFilters, filterChanged } from "../../actions";
import { useEffect } from "react";

import Spinner from '../spinner/Spinner';

const HeroesFilters = () => {
    const {filters, filtersLoadingStatus, activeFiltersBtn} = useSelector(state => state.filters);

    const dispatch = useDispatch();
    const {request} = useHttp();

    useEffect(() => {
        dispatch(fetchFilters(request));
    }, [])

    if (filtersLoadingStatus === "loading") {
        return <Spinner/>;
    } else if (filtersLoadingStatus === "error") {
        return <h5 className="text-center mt-5">Ошибка загрузки</h5>
    }

    const renderFilters = (arr) => {
        if (arr.length === 0) {
            return <h5 className="text-center mt-5">Фильтров пока нет</h5>
        }
        
        return arr.map(({name, label, clazz}) => {
            const classes = `btn ${clazz} ` + (name === activeFiltersBtn ? 'active': '');

            return <button 
                key={name} 
                className={classes}
                onClick={() => dispatch(filterChanged(name))}>{label}</button>
        })
    }

    return (
        <div className="card shadow-lg mt-4">
            <div className="card-body">
                <p className="card-text">Отфильтруйте героев по элементам</p>
                <div className="btn-group">
                    {renderFilters(filters)}
                </div>
            </div>
        </div>
    )
}

export default HeroesFilters;